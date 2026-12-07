import { copyText } from "./clipboard";

const menu = document.querySelector<HTMLButtonElement>(".menu-toggle")!;
const nav = document.querySelector<HTMLElement>("#site-nav")!;
const developer = nav.querySelector<HTMLDetailsElement>("details")!;
const contents = document.querySelector<HTMLButtonElement>(".contents-toggle");
const theme = document.querySelector<HTMLButtonElement>(".theme")!;
function setMenu(open: boolean) {
	menu.setAttribute("aria-expanded", String(open));
	nav.classList.toggle("open", open);
	if (open) nav.querySelector("a")?.focus();
	else developer.open = false;
}
menu.onclick = () => setMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click", (event) => {
	if (!(event.target instanceof Element)) return;
	if (!developer.contains(event.target)) developer.open = false;
	if (
		!event.target.closest(".site-header") ||
		event.target.closest("#site-nav a")
	)
		setMenu(false);
	if (event.target.closest("#contents a"))
		contents?.setAttribute("aria-expanded", "false");
});
document.addEventListener("keydown", (event) => {
	if (event.key !== "Escape") return;
	if (developer.open) {
		developer.open = false;
		developer.querySelector("summary")?.focus();
	} else if (nav.classList.contains("open")) {
		setMenu(false);
		menu.focus();
	} else if (contents?.getAttribute("aria-expanded") === "true") {
		contents.setAttribute("aria-expanded", "false");
		contents.focus();
	}
});
if (contents)
	contents.onclick = () =>
		contents.setAttribute(
			"aria-expanded",
			String(contents.getAttribute("aria-expanded") !== "true"),
		);
theme.setAttribute(
	"aria-pressed",
	String(document.documentElement.dataset.theme === "dark"),
);
theme.onclick = () => {
	const dark = theme.getAttribute("aria-pressed") !== "true";
	document.documentElement.dataset.theme = dark ? "dark" : "light";
	theme.setAttribute("aria-pressed", String(dark));
};
function markLocation() {
	for (const group of document.querySelectorAll("#site-nav, #contents")) {
		const links = Array.from(group.querySelectorAll<HTMLAnchorElement>("a"));
		for (const link of links) link.removeAttribute("aria-current");
		const matches = links.filter(
			(link) =>
				link.origin === location.origin && link.pathname === location.pathname,
		);
		const anchor = matches.find(
			(link) => link.hash && link.hash === location.hash,
		);
		if (anchor) anchor.setAttribute("aria-current", "location");
		else
			matches.find((link) => !link.hash)?.setAttribute("aria-current", "page");
	}
}
markLocation();
window.addEventListener("hashchange", markLocation);
document.addEventListener("click", (event) => {
	const link =
		event.target instanceof Element
			? event.target.closest<HTMLAnchorElement>("a[href]")
			: null;
	if (
		!link ||
		link.origin !== location.origin ||
		link.pathname !== location.pathname ||
		!link.hash
	)
		return;
	const target = document.getElementById(link.hash.slice(1));
	if (target) {
		target.tabIndex = -1;
		target.focus({ preventScroll: true });
	}
});
for (const button of document.querySelectorAll<HTMLButtonElement>(
	"[data-copy]",
)) {
	button.onclick = async () => {
		const code = document.getElementById(button.dataset.copy!)!;
		const status = button.parentElement!.querySelector("span")!;
		try {
			await copyText(code.textContent!);
			status.textContent =
				button.textContent === "Copy command" ? "Command copied" : "Copied";
		} catch {
			status.textContent = "Select and copy the code manually.";
		}
	};
}
for (const list of document.querySelectorAll<HTMLElement>('[role="tablist"]')) {
	const tabs = Array.from(
		list.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
	);
	for (const [index, tab] of tabs.entries()) {
		tab.addEventListener("click", () => {
			for (const item of tabs) {
				const selected = item === tab;
				item.setAttribute("aria-selected", String(selected));
				item.tabIndex = selected ? 0 : -1;
				if (
					item.getAttribute("aria-controls") !==
					tab.getAttribute("aria-controls")
				)
					document.getElementById(item.getAttribute("aria-controls")!)!.hidden =
						true;
			}
			const panel = document.getElementById(
				tab.getAttribute("aria-controls")!,
			)!;
			panel.hidden = false;
			panel.setAttribute("aria-labelledby", tab.id);
		});
		tab.addEventListener("keydown", (event) => {
			const next = {
				ArrowRight: (index + 1) % tabs.length,
				ArrowLeft: (index + tabs.length - 1) % tabs.length,
				Home: 0,
				End: tabs.length - 1,
			}[event.key];
			if (next === undefined) return;
			event.preventDefault();
			tabs[next].focus();
			tabs[next].click();
		});
	}
}
if ("serviceWorker" in navigator)
	void navigator.serviceWorker.register("/sw.js").catch(() => {
		/* Offline installation depends on browser policy. */
	});
