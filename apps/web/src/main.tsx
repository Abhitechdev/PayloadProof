import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import type { Report, Direction, OpenApiSelection } from "@payloadproof/core";
import "./style.css";
import "./site";
import { copyText } from "./clipboard";
import { Editor } from "./Editor";
import { Findings } from "./Findings";
import { paymentBaseline, paymentCandidate } from "./payment";
const landingDemo =
	new URLSearchParams(location.search).get("demo") === "payment";
const baselineDemo = `{\n  "type": "object",\n  "properties": {\n    "amount": { "type": "integer" },\n    "status": { "type": "string", "enum": ["paid"] }\n  },\n  "required": ["amount", "status"]\n}`;
const candidateDemo = `{\n  "type": "object",\n  "properties": {\n    "amount": { "type": "string" },\n    "status": { "type": "string", "enum": ["paid", "refunded"] }\n  },\n  "required": ["amount", "status"]\n}`;

interface Result {
	report: Report;
	artifacts: Record<string, string>;
	generationError: string;
}
function App() {
	const [baseline, setBaseline] = useState(
			landingDemo ? JSON.stringify(paymentBaseline, null, 2) : baselineDemo,
		),
		[candidate, setCandidate] = useState(
			landingDemo ? JSON.stringify(paymentCandidate, null, 2) : candidateDemo,
		);
	const [direction, setDirection] = useState<Direction>(
			landingDemo &&
				new URLSearchParams(location.search).get("direction") === "request"
				? "request"
				: "response",
		),
		[mode, setMode] = useState("compare");
	const [demoRevision, setDemoRevision] = useState(0);
	const [selection, setSelection] = useState<OpenApiSelection>({
		path: "/payments",
		method: "post",
		role: "response",
		status: "200",
		webhook: "payment",
	});
	const [dark, setDark] = useState(false),
		[busy, setBusy] = useState(false),
		[error, setError] = useState("");
	const [result, setResult] = useState<Result>();
	const [copied, setCopied] = useState("");
	const [pendingReads, setPendingReads] = useState(0);
	const current = useRef<Worker | null>(null);
	useEffect(() => {
		document.documentElement.dataset.theme = dark ? "dark" : "light";
	}, [dark]);
	function reset() {
		setCopied("");
		current.current?.terminate();
		current.current = null;
		setBusy(false);
		setError("");
		setResult(undefined);
	}
	function run() {
		reset();
		if (!baseline.trim() || !candidate.trim()) {
			setError("Both editors need input. Paste or upload a file on each side.");
			return;
		}
		setBusy(true);
		const worker = new Worker(new URL("./analyze.worker.ts", import.meta.url), {
			type: "module",
		});
		current.current = worker;
		function finish(message?: string, value?: Result) {
			worker.terminate();
			if (current.current !== worker) return;
			current.current = null;
			setBusy(false);
			setError(message || "");
			setResult(value);
		}
		const timer = setTimeout(
			() => finish("Analysis time limit reached."),
			4000,
		);
		worker.onmessage = ({ data }) => {
			clearTimeout(timer);
			finish(data.error, data.report ? data : undefined);
		};
		worker.onerror = () => {
			clearTimeout(timer);
			finish("Worker could not complete analysis.");
		};
		worker.postMessage({ baseline, candidate, direction, mode, selection });
	}
	async function copy(name: string, body: string) {
		setCopied("");
		try {
			await copyText(body);
		} catch (e) {
			setError(String(e));
			return;
		}
		setCopied(name);
	}
	function download(name: string, body: string) {
		const href = URL.createObjectURL(new Blob([body], { type: "text/plain" }));
		const a = document.createElement("a");
		a.href = href;
		a.download = name;
		a.click();
		setTimeout(() => URL.revokeObjectURL(href), 1000);
	}
	function editor(title: string, value: string, set: (value: string) => void) {
		return (
			<Editor
				key={mode + title + demoRevision}
				title={title}
				value={value}
				yaml={mode === "openapi"}
				error={setError}
				onRead={(active) => {
					if (active) reset();
					setPendingReads((count) => count + (active ? 1 : -1));
				}}
				copy={copy}
				onEdit={(v) => {
					reset();
					set(v);
				}}
			/>
		);
	}
	return (
		<main className="workspace" id="main">
			<div className="work-title">
				<div>
					<p className="overline">Contract analysis</p>
					<h1>Contract workspace</h1>
					<p>
						Compare the payment example or load your own contracts. Both inputs
						stay on this device.
					</p>
				</div>
				<button
					type="button"
					aria-pressed={dark}
					onClick={() => setDark(!dark)}
				>
					Dark theme
				</button>
			</div>
			<div className="toolbar">
				<label>
					Input mode
					<select
						value={mode}
						onChange={(e) => {
							reset();
							setMode(e.target.value);
						}}
					>
						<option value="compare">Schema comparison</option>
						<option value="validate">Validate payload</option>
						<option value="samples">Compare payload samples</option>
						<option value="openapi">OpenAPI body comparison</option>
					</select>
				</label>
				{mode === "compare" && (
					<label>
						Compatibility direction
						<select
							value={direction}
							onChange={(e) => {
								reset();
								setDirection(e.target.value as Direction);
							}}
						>
							<option value="response">Response / webhook</option>
							<option value="request">Request</option>
						</select>
					</label>
				)}
				{mode === "openapi" && (
					<>
						<label>
							Body to compare
							<select
								value={selection.role}
								onChange={(e) => {
									reset();
									setSelection({
										...selection,
										role: e.target.value as OpenApiSelection["role"],
									});
								}}
							>
								<option value="response">Response</option>
								<option value="request">Request</option>
								<option value="webhook">Webhook delivery</option>
							</select>
						</label>
						{selection.role === "webhook" ? (
							<label>
								Webhook name
								<input
									value={selection.webhook}
									onChange={(e) => {
										reset();
										setSelection({ ...selection, webhook: e.target.value });
									}}
								/>
							</label>
						) : (
							<>
								<label>
									Operation path
									<input
										value={selection.path}
										onChange={(e) => {
											reset();
											setSelection({ ...selection, path: e.target.value });
										}}
									/>
								</label>
								<label>
									Method
									<select
										value={selection.method}
										onChange={(e) => {
											reset();
											setSelection({ ...selection, method: e.target.value });
										}}
									>
										{[
											"get",
											"post",
											"put",
											"patch",
											"delete",
											"head",
											"options",
											"trace",
										].map((m) => (
											<option key={m} value={m}>
												{m.toUpperCase()}
											</option>
										))}
									</select>
								</label>
								{selection.role === "response" && (
									<label>
										Response status
										<input
											value={selection.status}
											onChange={(e) => {
												reset();
												setSelection({ ...selection, status: e.target.value });
											}}
										/>
									</label>
								)}
							</>
						)}
					</>
				)}
				<button type="button" disabled={busy || pendingReads > 0} onClick={run}>
					{pendingReads > 0
						? "Reading file…"
						: busy
							? "Analyzing…"
							: mode === "compare" || mode === "openapi"
								? "Analyze contracts"
								: mode === "samples"
									? "Compare samples"
									: "Validate payload"}
				</button>
				<button
					className="secondary"
					type="button"
					onClick={() => {
						reset();
						setMode("compare");
						setDirection("response");
						setDemoRevision((x) => x + 1);
						setBaseline(baselineDemo);
						setCandidate(candidateDemo);
					}}
				>
					Load webhook demo
				</button>
			</div>
			{result && (
				<p className="report-link">
					<a href="#results">View analysis results ↓</a>
				</p>
			)}
			<div className="editors">
				{editor(
					mode === "samples" ? "Baseline sample" : "Trusted baseline",
					baseline,
					setBaseline,
				)}
				{editor(
					mode === "compare" || mode === "openapi"
						? "Candidate contract"
						: mode === "samples"
							? "Candidate sample"
							: "Payload",
					candidate,
					setCandidate,
				)}
			</div>
			{error && <p role="alert">{error}</p>}
			<section className="results" id="results">
				<section className="panel" aria-label="Analysis results">
					{result ? (
						<Findings
							report={result.report}
							regression={result.artifacts["regression.json"]}
							copy={copy}
							download={download}
						/>
					) : (
						<>
							<h2>Compatibility report</h2>
							<p>Select an input mode and run analysis to inspect findings.</p>
						</>
					)}
				</section>
				<div className="panel artifacts">
					<h2>Artifacts</h2>
					<p role="status">
						{copied
							? "Copied " + copied
							: result
								? "Analysis complete · " + result.report.status.toUpperCase()
								: ""}
					</p>
					{!result && <p>Generated files appear after analysis.</p>}
					{result?.generationError && <p>{result.generationError}</p>}
					{Object.entries(result?.artifacts ?? {}).map(([name, body]) => (
						<details key={name}>
							<summary>{name}</summary>
							<pre>{body}</pre>
							<button type="button" onClick={() => download(name, body)}>
								Download {name}
							</button>{" "}
							<button type="button" onClick={() => void copy(name, body)}>
								Copy {name}
							</button>
						</details>
					))}
				</div>
			</section>
		</main>
	);
}
createRoot(document.getElementById("root")!).render(<App />);
