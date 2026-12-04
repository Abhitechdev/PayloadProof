const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const nav = document.querySelector<HTMLElement>("#site-nav");
function closeMenu() {
	toggle?.setAttribute("aria-expanded", "false");
	nav?.classList.remove("open");
}
toggle?.addEventListener("click", () => {
	const open = toggle.getAttribute("aria-expanded") !== "true";
	toggle.setAttribute("aria-expanded", String(open));
	nav?.classList.toggle("open", open);
});
nav?.addEventListener("click", closeMenu);
document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && nav?.classList.contains("open")) {
		closeMenu();
		toggle?.focus();
	}
});
if ("serviceWorker" in navigator)
	void navigator.serviceWorker.register("/sw.js").catch(() => {
		/* Browser policy may disable offline installation. */
	});
