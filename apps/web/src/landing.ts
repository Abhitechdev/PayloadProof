import "./site";
import { paymentBaseline, paymentCandidate } from "./payment";
import { copyText } from "./clipboard";
import type { Direction, Report } from "@payloadproof/core";
const output = document.querySelector<HTMLElement>("#demo-result")!;
const baseline = JSON.stringify(paymentBaseline),
	candidate = JSON.stringify(paymentCandidate);
document.querySelector("#before-enum")!.textContent = JSON.stringify(
	paymentBaseline.properties.status.enum,
);
document.querySelector("#after-enum")!.textContent = JSON.stringify(
	paymentCandidate.properties.status.enum,
);
let current: Worker | undefined;
function line(tag: string, text: string, style: string) {
	const el = document.createElement(tag);
	el.className = style;
	el.textContent = text;
	return el;
}
function compare(direction: Direction) {
	document.querySelector<HTMLAnchorElement>(".demo-open")!.href =
		"/workspace/?demo=payment&direction=" + direction;
	current?.terminate();
	const worker = new Worker(new URL("./analyze.worker.ts", import.meta.url), {
		type: "module",
	});
	current = worker;
	output.textContent = "Running local comparison…";
	const stop = () => {
		worker.terminate();
		clearTimeout(timer);
	};
	const fail = () => {
		stop();
		if (current !== worker) return;
		output.textContent = "Comparison unavailable. Open the workspace to retry.";
	};
	const timer = setTimeout(fail, 4000);
	worker.onerror = fail;
	worker.onmessage = ({ data }) => {
		stop();
		if (current !== worker) return;
		const report: Report = data.report;
		if (!report) {
			fail();
			return;
		}
		const finding = report.findings.find((f) => Object.hasOwn(f, "proof"));
		output.replaceChildren(
			line(
				"strong",
				finding
					? "Breaking change"
					: report.status === "pass"
						? "Compatible request"
						: "Analysis incomplete",
				finding ? "breaking" : "accepted",
			),
		);
		if (finding) {
			output.append(
				line("code", finding.id + "  ·  " + finding.path, "rule"),
				line("p", "Verified counterexample", "code-caption"),
				line("pre", JSON.stringify(finding.proof), "witness"),
				line(
					"p",
					direction === "request"
						? "Baseline accepted   /   Candidate rejected"
						: "Baseline rejected   /   Candidate accepted",
					"validation",
				),
			);
		} else
			output.append(
				line(
					"p",
					report.status === "pass"
						? "The candidate accepts the requests allowed by the baseline."
						: "The engine could not prove compatibility for this comparison.",
					"validation",
				),
			);
	};
	worker.postMessage({ mode: "compare", baseline, candidate, direction });
}
const directions =
	document.querySelectorAll<HTMLButtonElement>("[data-direction]");
for (const button of directions) {
	button.onclick = () => {
		for (const item of directions)
			item.setAttribute("aria-pressed", String(item === button));
		compare(button.dataset.direction === "request" ? "request" : "response");
	};
}
compare("response");
document.querySelector<HTMLButtonElement>("#copy-cli")!.onclick = async () => {
	const state = document.querySelector("#copy-state")!;
	try {
		await copyText(document.querySelector("#command")!.textContent!);
		state.textContent = "Command copied";
	} catch {
		state.textContent = "Select the command to copy it manually.";
	}
};
