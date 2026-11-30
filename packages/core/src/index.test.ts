import { describe, expect, it } from "vitest";
import { compare, generateTypeScript } from "./index.js";
describe("directional compatibility", () => {
  it("proves a response enum expansion breaks old consumers", () => { const r=compare({type:"string",enum:["paid"]},{type:"string",enum:["paid","refunded"]},"response"); expect(r.status).toBe("fail"); expect(r.findings[0].proof).toBe("refunded"); });
  it("proves a request property requirement breaks clients", () => { const r=compare({type:"object",properties:{a:{type:"string"}}},{type:"object",properties:{a:{type:"string"}},required:["a"]},"request"); expect(r.status).toBe("fail"); });
  it("fails closed for compositions", () => expect(compare({oneOf:[]},{type:"string"}).status).toBe("incomplete"));
  it("generates named interfaces", () => expect(generateTypeScript({type:"object",properties:{id:{type:"integer"}},required:["id"]},"Event")).toContain("interface Event"));
});
