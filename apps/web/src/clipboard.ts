export async function copyText(text: string) {
	try {
		await navigator.clipboard.writeText(text);
		return;
	} catch {
		const active = document.activeElement,
			buffer = document.createElement("textarea");
		buffer.value = text;
		buffer.style.position = "fixed";
		buffer.style.opacity = "0";
		document.body.append(buffer);
		buffer.select();
		try {
			if (!document.execCommand("copy"))
				throw new Error(
					"Clipboard unavailable. Select and copy the text manually.",
				);
		} finally {
			buffer.remove();
			if (active instanceof HTMLElement) active.focus();
		}
	}
}
