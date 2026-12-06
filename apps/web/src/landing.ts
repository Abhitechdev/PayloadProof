import "./site";
import { paymentBaseline, paymentCandidate } from "./payment";
import type { Direction, Report } from "@payloadproof/core";
const output = document.querySelector<HTMLElement>("#demo-result")!;
const lab = document.querySelector<HTMLElement>("#lab-result")!;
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
	for (const link of document.querySelectorAll<HTMLAnchorElement>(".demo-open"))
		link.href = "/workspace/?demo=payment&direction=" + direction;
	current?.terminate();
	const worker = new Worker(new URL("./analyze.worker.ts", import.meta.url), {
		type: "module",
	});
	current = worker;
	output.textContent = lab.textContent = "Running local comparison…";
	const stop = () => {
		worker.terminate();
		clearTimeout(timer);
	};
	const fail = () => {
		stop();
		if (current !== worker) return;
		output.textContent = lab.textContent =
			"Comparison unavailable. Open the workspace to retry.";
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
		lab.replaceChildren(
			...Array.from(output.children, (el) => el.cloneNode(true)),
		);
		lab.querySelector(".witness")?.classList.replace("witness", "lab-witness");
	};
	worker.postMessage({ mode: "compare", baseline, candidate, direction });
}
const heroButtons =
	document.querySelectorAll<HTMLButtonElement>("[data-direction]");
const labButtons = document.querySelectorAll<HTMLButtonElement>("[data-lab]");
function selectDirection(direction: Direction) {
	for (const button of heroButtons)
		button.setAttribute(
			"aria-pressed",
			String(button.dataset.direction === direction),
		);
	for (const button of labButtons) {
		const active = button.dataset.lab === direction;
		button.setAttribute("aria-selected", String(active));
		button.tabIndex = active ? 0 : -1;
		if (active) lab.setAttribute("aria-labelledby", button.id);
	}
	compare(direction);
}
for (const button of [...heroButtons, ...labButtons])
	button.onclick = () =>
		selectDirection(
			(button.dataset.direction ?? button.dataset.lab) === "request"
				? "request"
				: "response",
		);
selectDirection("response");
