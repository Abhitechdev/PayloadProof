import { useMemo, useState } from "react";
import type { Report } from "@payloadproof/core";
interface Props {
	report: Report;
	regression?: string;
	copy: (name: string, text: string) => void;
	download: (name: string, text: string) => void;
}
export function Findings({ report, regression, copy, download }: Props) {
	const [selected, setSelected] = useState(0);
	const finding = report.findings[selected];
	const fixture = useMemo(
		() => (regression ? JSON.parse(regression) : null),
		[regression],
	);
	const witness = finding && Object.hasOwn(finding, "proof") && fixture;
	return (
		<div className="inspection">
			<div>
				<h2>
					Compatibility report{" "}
					<span className={"verdict " + report.status}>
						{report.status.toUpperCase()}
					</span>
				</h2>
				{report.findings.length === 0 ? (
					<p>No breaking findings in this analysis.</p>
				) : (
					<ul className="finding-list">
						{report.findings.map((f, i) => (
							<li key={f.id + "|" + f.path}>
								<button
									type="button"
									aria-pressed={i === selected}
									onClick={() => setSelected(i)}
								>
									<strong className={f.severity}>{f.severity}</strong>
									<code>{f.path}</code>
									<small>{f.id}</small>
								</button>
							</li>
						))}
					</ul>
				)}
			</div>
			{finding && (
				<section className="proof">
					<h3>{witness ? "Verified counterexample" : "Finding details"}</h3>
					<p className="rule-line">
						{finding.id} · JSON Pointer{" "}
						{finding.path === "$" ? '"" (root)' : finding.path}
					</p>
					<p>{finding.message}</p>
					{witness && (
						<>
							<pre>{JSON.stringify(finding.proof, null, 2)}</pre>
							<div className="decisions">
								<span>
									Baseline ·{" "}
									{report.direction === "request" ? "Accepted" : "Rejected"}
								</span>
								<span>
									Candidate ·{" "}
									{report.direction === "request" ? "Rejected" : "Accepted"}
								</span>
							</div>
							<p>
								{report.direction === "request"
									? "Request: keep accepting this existing client input."
									: "Response: keep this output readable by the existing consumer."}
							</p>
							<details className="constraints">
								<summary>Inspect baseline and candidate constraints</summary>
								<h4>Baseline contract</h4>
								<pre>{JSON.stringify(fixture.baseline, null, 2)}</pre>
								<h4>Candidate contract</h4>
								<pre>{JSON.stringify(fixture.candidate, null, 2)}</pre>
							</details>
							<div className="actions">
								<button
									type="button"
									onClick={() =>
										copy("witness", JSON.stringify(finding.proof, null, 2))
									}
								>
									Copy witness
								</button>
								<button
									type="button"
									onClick={() => download("regression.json", regression!)}
								>
									Download fixture
								</button>
							</div>
						</>
					)}
				</section>
			)}
		</div>
	);
}
