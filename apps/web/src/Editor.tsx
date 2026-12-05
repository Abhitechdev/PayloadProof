import { useEffect, useMemo, useRef, useState } from "react";
import { parseJson } from "@payloadproof/core";

interface EditorProps {
	title: string;
	value: string;
	yaml: boolean;
	onEdit: (value: string) => void;
	copy: (name: string, text: string) => void;
	error: (message: string) => void;
	onRead: (active: boolean) => void;
}
export function Editor({
	title,
	value,
	yaml,
	onEdit,
	copy,
	error,
	onRead,
}: EditorProps) {
	const [name, setName] = useState(""),
		[scroll, setScroll] = useState({ x: 0, y: 0 });
	const request = useRef(0);
	useEffect(
		() => () => {
			request.current++;
		},
		[],
	);
	const lines = useMemo(() => value.split("\n").length, [value]);
	const colored = useMemo(() => {
		if (value.length > 24000 || !/^\s*[\[{]/.test(value)) return null;
		const pattern =
			/("(?:\\.|[^"\\])*"\s*:|"(?:\\.|[^"\\])*"|\b(?:true|false|null|-?\d+(?:\.\d+)?)\b)/g;
		const tokens = [];
		let end = 0;
		for (const match of value.matchAll(pattern)) {
			const start = match.index!;
			const text = match[0];
			tokens.push(
				value.slice(end, start),
				<span
					key={start}
					className={
						text.endsWith(":")
							? "key"
							: text.startsWith('"')
								? "string"
								: "number"
					}
				>
					{text}
				</span>,
			);
			end = start + text.length;
		}
		return [...tokens, value.slice(end)];
	}, [value]);
	function edit(text: string) {
		request.current++;
		setName("");
		onEdit(text);
	}
	async function upload(file?: File) {
		if (!file) return;
		const id = ++request.current;
		onRead(true);
		try {
			if (file.size > 1000000)
				throw Error("File exceeds 1 MB. Choose a smaller file.");
			const text = await file.text();
			if (id === request.current) {
				onEdit(text);
				setName(file.name);
			}
		} catch (e) {
			if (id === request.current) error(String(e));
		} finally {
			onRead(false);
		}
	}
	const first = Math.floor(scroll.y / 22);
	return (
		<section
			className="editor"
			aria-label={title + " editor"}
			onDragOver={(e) => e.preventDefault()}
			onDrop={(e) => {
				e.preventDefault();
				void upload(e.dataTransfer.files[0]);
			}}
		>
			<div className="editor-head">
				<strong>{title}</strong>
				<label className="upload">
					Upload
					<input
						type="file"
						aria-label={"Upload " + title}
						accept={yaml ? ".json,.yaml,.yml" : ".json"}
						onChange={(e) => {
							void upload(e.target.files?.[0]);
							e.target.value = "";
						}}
					/>
				</label>
			</div>
			<div className="code-area">
				<div aria-hidden="true" className="gutter">
					<div style={{ transform: "translateY(-" + (scroll.y % 22) + "px)" }}>
						{Array.from(
							{ length: Math.max(0, Math.min(22, lines - first)) },
							(_, i) => first + i + 1,
						).join("\n")}
					</div>
				</div>
				<div className="code-layer">
					{colored && (
						<div className="highlight" aria-hidden="true">
							<pre
								style={{
									transform:
										"translate(" + -scroll.x + "px," + -scroll.y + "px)",
								}}
							>
								{colored}
							</pre>
						</div>
					)}
					<textarea
						className={colored ? "colored" : ""}
						aria-label={title}
						spellCheck={false}
						wrap="off"
						value={value}
						onChange={(e) => edit(e.target.value)}
						onScroll={(e) =>
							setScroll({
								x: e.currentTarget.scrollLeft,
								y: e.currentTarget.scrollTop,
							})
						}
					/>
				</div>
			</div>
			<div className="editor-foot">
				<span title={name}>
					{name || (yaml ? "JSON / YAML" : "JSON") + " · 1 MB"}
				</span>
				<button
					type="button"
					aria-label={"Format JSON in " + title}
					onClick={() => {
						try {
							const formatted = JSON.stringify(parseJson(value), null, 2);
							if (new TextEncoder().encode(formatted).length > 1000000)
								throw Error("Formatted input exceeds 1 MB");
							edit(formatted);
						} catch (e) {
							error("Format JSON: " + String(e));
						}
					}}
				>
					Format JSON
				</button>
				<button
					type="button"
					aria-label={"Copy " + title}
					onClick={() => copy(title, value)}
				>
					Copy
				</button>
				<button
					type="button"
					aria-label={"Clear " + title}
					onClick={() => edit("")}
				>
					Clear
				</button>
			</div>
		</section>
	);
}
