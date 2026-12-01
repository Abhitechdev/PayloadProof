import { z } from "zod";

// Generated-form artifact retained as a compilation/parity fixture.
export const EventSchema = z.object({
	id: z.number().int(),
	status: z.enum(["paid", "refunded"]),
	note: z.string().optional(),
});
export type Event = z.infer<typeof EventSchema>;
