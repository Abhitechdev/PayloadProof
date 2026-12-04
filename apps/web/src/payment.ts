export const paymentBaseline = {
	type: "object",
	properties: { status: { type: "string", enum: ["paid"] } },
	required: ["status"],
	additionalProperties: false,
};
export const paymentCandidate = {
	...paymentBaseline,
	properties: { status: { type: "string", enum: ["paid", "refunded"] } },
};
