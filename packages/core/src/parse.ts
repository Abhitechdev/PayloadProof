export function parseJson(
	input: string,
	limit = 1_000_000,
	maxDepth = 100,
): unknown {
	if (input.length > limit || new TextEncoder().encode(input).length > limit)
		throw Error("Input exceeds 1 MB byte limit");
	const stack: (Set<string> | null)[] = [];
	let nodes = 0;
	for (let i = 0; i < input.length; i++) {
		const c = input[i];
		if (c === "{" || c === "[") {
			stack.push(c === "{" ? new Set() : null);
			if (stack.length > maxDepth)
				throw Error("Maximum nesting depth exceeded");
		} else if (c === "}" || c === "]") stack.pop();
		else if (c === "-" || (c >= "0" && c <= "9")) {
			const start = i;
			while (i + 1 < input.length && /[0-9eE+.\-]/.test(input[i + 1])) i++;
			const literal = input.slice(start, i + 1);
			const value = Number(literal);
			// Reject lossy decimal round trips before JSON.parse discards the original token.
			if (
				!Number.isFinite(value) ||
				decimal(literal) !== decimal(String(value))
			)
				throw Error("Unsafe numeric precision");
		} else if (c === '"') {
			const start = i;
			while (++i < input.length && input[i] !== '"') if (input[i] === "\\") i++;
			let next = i + 1;
			while (next < input.length && /\s/.test(input[next])) next++;
			if (input[next] === ":") {
				const key: string = JSON.parse(input.slice(start, i + 1));
				if (["__proto__", "prototype", "constructor"].includes(key))
					throw Error("Unsafe property name");
				const keys = stack.at(-1);
				if (keys?.has(key)) throw Error("Duplicate JSON key");
				keys?.add(key);
			}
		}
		if ((c === "," || c === "{" || c === "[") && ++nodes > 20000)
			throw Error("Input node limit exceeded");
	}
	return JSON.parse(input, (_key, value) => {
		if (
			typeof value === "number" &&
			(!Number.isFinite(value) ||
				(Number.isInteger(value) && !Number.isSafeInteger(value)))
		)
			throw Error("Unsafe numeric precision");
		return value;
	});
}
function decimal(raw: string): string {
	const [mantissa, exponent = "0"] = raw.toLowerCase().split("e");
	const [whole, fraction = ""] = mantissa.replace(/^-/, "").split(".");
	const digits = (whole + fraction).replace(/^0+/, "");
	if (!digits) return "0";
	const significant = digits.replace(/0+$/, "");
	return (
		(mantissa.startsWith("-") ? "-" : "") +
		significant +
		"e" +
		(Number(exponent) - fraction.length + digits.length - significant.length)
	);
}
