import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import type { Report, Direction, OpenApiSelection } from "@payloadproof/core";
import "./style.css";
if (location.protocol !== "file:" && "serviceWorker" in navigator)
	void navigator.serviceWorker.register("/sw.js");
const baselineDemo = `{\n  "type": "object",\n  "properties": {\n    "amount": { "type": "integer" },\n    "status": { "type": "string", "enum": ["paid"] }\n  },\n  "required": ["amount", "status"]\n}`;
const candidateDemo = `{\n  "type": "object",\n  "properties": {\n    "amount": { "type": "string" },\n    "status": { "type": "string", "enum": ["paid", "refunded"] }\n  },\n  "required": ["amount", "status"]\n}`;

interface Result {
	report: Report;
	artifacts: Record<string, string>;
	generationError: string;
}
function App() {
	const [baseline, setBaseline] = useState(baselineDemo),
		[candidate, setCandidate] = useState(candidateDemo);
	const [direction, setDirection] = useState<Direction>("response"),
		[mode, setMode] = useState("compare");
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
		const trigger = document.activeElement;
		try {
			await navigator.clipboard.writeText(body);
		} catch {
			const buffer = document.createElement("textarea");
			buffer.value = body;
			buffer.style.position = "fixed";
			buffer.style.opacity = "0";
			document.body.append(buffer);
			buffer.select();
			try {
				if (!document.execCommand("copy")) throw Error();
			} catch {
				setError("Clipboard unavailable. Use Download.");
				return;
			} finally {
				buffer.remove();
				if (trigger instanceof HTMLElement) trigger.focus();
			}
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
			<section className="editor">
				<strong>{title}</strong>
				<input
					aria-label={"Upload " + title}
					type="file"
					accept={mode === "openapi" ? ".json,.yaml,.yml" : ".json"}
					onChange={async (e) => {
						const file = e.target.files?.[0];
						if (!file) return;
						reset();
						try {
							if (file.size > 1000000) throw Error("File exceeds 1 MB");
							set(await file.text());
						} catch (err) {
							setError(String(err));
						}
					}}
				/>
				<textarea
					aria-label={title}
					spellCheck={false}
					value={value}
					onChange={(e) => {
						reset();
						set(e.target.value);
					}}
				/>
			</section>
		);
	}
	return (
		<main>
			<header>
				<strong>PayloadProof</strong>
				<button
					type="button"
					aria-pressed={dark}
					onClick={() => setDark(!dark)}
				>
					Dark theme
				</button>
				<a href="/guide/">Usage guide</a>
			</header>
			<h1>Contract workspace</h1>
			<p>
				Will an API change break an existing client? Analyze the payment example
				below, or upload your own contracts. Both inputs stay in this browser.
			</p>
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
				<button type="button" disabled={busy} onClick={run}>
					{busy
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
						setBaseline(baselineDemo);
						setCandidate(candidateDemo);
					}}
				>
					Load webhook demo
				</button>
			</div>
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
			<section className="results">
				<div className="panel" aria-live="polite">
					<h2>Compatibility report</h2>
					{result ? (
						<>
							<strong>{result.report.status.toUpperCase()}</strong>
							<ul>
								{result.report.findings.map((f) => (
									<li key={f.id + f.path}>
										<b className={f.severity}>{f.severity}</b>
										<div>
											<code>
												{f.id} · {f.path}
											</code>
											<p>{f.message}</p>
											{Object.hasOwn(f, "proof") && (
												<>
													<p>
														{result.report.direction === "request"
															? "Baseline accepts this request. Candidate rejects it."
															: "Candidate accepts this output. Baseline rejects it."}
													</p>
													<pre>{JSON.stringify(f.proof, null, 2)}</pre>
												</>
											)}
										</div>
									</li>
								))}
							</ul>
						</>
					) : (
						<p>Run analysis to see findings.</p>
					)}
				</div>
				<div className="panel">
					<h2>Artifacts</h2>
					<p role="status">{copied && "Copied " + copied}</p>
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
