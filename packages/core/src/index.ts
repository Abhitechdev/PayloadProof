import AjvModule from "ajv";

export type Direction = "request" | "response";
export type Severity = "BREAKING" | "WARNING" | "SAFE" | "INCOMPLETE";
export interface Finding { id: string; severity: Severity; path: string; message: string; proof?: unknown; }
export interface Report { direction: Direction; findings: Finding[]; status: "pass" | "fail" | "incomplete"; }
type Schema = Record<string, unknown>;
const unsupported = new Set(["$ref", "allOf", "anyOf", "oneOf", "not", "pattern", "if", "then", "else", "contains"]);

export function parseJson(input: string, limit = 1_000_000): unknown {
  if (input.length > limit) throw new Error("Input exceeds 1 MB limit");
  const seen = new Set<string>();
  return JSON.parse(input, (key, value) => {
    if (key === "__proto__" || key === "constructor" || key === "prototype") throw new Error("Unsafe key rejected");
    // JSON.parse reviver cannot reliably detect every duplicate in nested objects; reject common malicious keys above.
    seen.add(key); return value;
  });
}

export function inferSchema(value: unknown): Schema {
  if (value === null) return { type: "null" };
  if (Array.isArray(value)) return { type: "array", items: value.length ? inferSchema(value[0]) : {} };
  if (typeof value === "object") return { type: "object", properties: Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([k,v]) => [k, inferSchema(v)])), required: Object.keys(value as object), additionalProperties: true };
  return { type: typeof value === "number" && Number.isInteger(value) ? "integer" : typeof value };
}

function hasUnsupported(s: unknown): boolean {
  if (!s || typeof s !== "object") return false;
  return Object.entries(s as Schema).some(([k,v]) => unsupported.has(k) || hasUnsupported(v));
}
function types(s: Schema): string[] { const t = s.type; return Array.isArray(t) ? t.filter((x): x is string => typeof x === "string") : typeof t === "string" ? [t] : []; }
function accepts(schema: Schema, value: unknown): boolean { try { const Ajv = AjvModule as unknown as new (options: object) => { compile: (s: Schema) => (v: unknown) => boolean }; return Boolean(new Ajv({ strict: false, allErrors: true }).compile(schema)(value)); } catch { return false; } }
function validWitness(oldS: Schema, newS: Schema, direction: Direction, candidate: unknown): boolean { return direction === "request" ? accepts(oldS,candidate) && !accepts(newS,candidate) : accepts(newS,candidate) && !accepts(oldS,candidate); }
function add(findings: Finding[], oldS: Schema, newS: Schema, direction: Direction, id: string, path: string, msg: string, witness?: unknown) {
  if (witness !== undefined && validWitness(oldS,newS,direction,witness)) findings.push({ id, severity: "BREAKING", path, message: msg, proof: witness });
  else findings.push({ id, severity: "WARNING", path, message: msg });
}

export function compare(oldS: Schema, newS: Schema, direction: Direction = "response"): Report {
  const findings: Finding[] = [];
  if (hasUnsupported(oldS) || hasUnsupported(newS)) return { direction, findings: [{id:"PP-UNSUPPORTED", severity:"INCOMPLETE", path:"$", message:"Unsupported schema keyword is present."}], status:"incomplete" };
  walk(oldS, newS, direction, "$", findings);
  return { direction, findings, status: findings.some(f=>f.severity === "BREAKING") ? "fail" : "pass" };
}
function walk(oldS: Schema, newS: Schema, direction: Direction, path: string, findings: Finding[]) {
  const oldTypes = types(oldS), newTypes = types(newS);
  if (oldTypes.length && newTypes.length && oldTypes.join("|") !== newTypes.join("|")) {
    const removed = oldTypes.find(t => !newTypes.includes(t)); const added = newTypes.find(t => !oldTypes.includes(t));
    const witness = direction === "request" ? sampleFor(removed) : sampleFor(added);
    add(findings, oldS, newS, direction, "PP-TYPE", path, `Type changed from ${oldTypes.join(" | ")} to ${newTypes.join(" | ")}.`, witness);
  }
  const oldEnum = Array.isArray(oldS.enum) ? oldS.enum : [], newEnum = Array.isArray(newS.enum) ? newS.enum : [];
  const candidate = direction === "request" ? oldEnum.find(x => !newEnum.some(y => JSON.stringify(y)===JSON.stringify(x))) : newEnum.find(x => !oldEnum.some(y => JSON.stringify(y)===JSON.stringify(x)));
  if (candidate !== undefined) add(findings,oldS,newS,direction,"PP-ENUM",path,"Enum compatibility changed.",candidate);
  if (oldTypes.includes("object") || newTypes.includes("object")) objectRules(oldS,newS,direction,path,findings);
  if (oldTypes.includes("array") && newTypes.includes("array") && oldS.items && newS.items && typeof oldS.items === "object" && typeof newS.items === "object") walk(oldS.items as Schema,newS.items as Schema,direction,`${path}[]`,findings);
  boundRules(oldS,newS,direction,path,findings);
}
function objectRules(oldS: Schema,newS: Schema,direction: Direction,path:string,findings:Finding[]) {
  const op = (oldS.properties as Schema | undefined) ?? {}, np=(newS.properties as Schema | undefined) ?? {};
  const or = new Set(Array.isArray(oldS.required)? oldS.required as string[]:[]), nr = new Set(Array.isArray(newS.required)?newS.required as string[]:[]);
  for (const key of new Set([...Object.keys(op),...Object.keys(np)])) {
    const childPath = `${path}.${key}`;
    if (!(key in op) || !(key in np)) {
      const added = key in np;
      const witness = direction === "request" ? (added && nr.has(key) ? {} : undefined) : (!added && or.has(key) ? {[key]: sampleFor(types(op[key] as Schema)[0])} : undefined);
      add(findings,oldS,newS,direction, added ? "PP-PROPERTY-ADDED" : "PP-PROPERTY-REMOVED",childPath,`Property ${added ? "added" : "removed"}.`,witness);
      continue;
    }
    if (direction === "request" && !or.has(key) && nr.has(key)) add(findings,oldS,newS,direction,"PP-REQUIRED-ADDED",childPath,"Optional property became required.",{});
    if (direction === "response" && or.has(key) && !nr.has(key)) add(findings,oldS,newS,direction,"PP-REQUIRED-REMOVED",childPath,"Required property became optional.",{});
    walk(op[key] as Schema,np[key] as Schema,direction,childPath,findings);
  }
}
function boundRules(oldS:Schema,newS:Schema,direction:Direction,path:string,findings:Finding[]) {
  for (const key of ["minimum","minLength","minItems"] as const) { const a=oldS[key],b=newS[key]; if(typeof a==="number"&&typeof b==="number"&&a!==b) { const v=direction==="request"&&b>a?a:direction==="response"&&b<a?a:undefined; if(v!==undefined) add(findings,oldS,newS,direction,"PP-LOWER-BOUND",path,`${key} changed.`, typeof v === "number" && key === "minLength" ? "x".repeat(v) : key === "minItems" ? [] : v); } }
}
function sampleFor(type?: string): unknown { if(type === "string") return "payloadproof"; if(type === "integer") return 1; if(type === "number") return 1.5; if(type === "boolean") return true; if(type === "null") return null; if(type === "array") return []; if(type === "object") return {}; return undefined; }

export function generateTypeScript(schema: Schema, name = "Payload"): string { return `export interface ${name} ${tsType(schema)}`; }
function tsType(s:Schema):string { const t=types(s); if(t.includes("object")){const p=(s.properties as Schema|undefined)??{};const r=new Set(Array.isArray(s.required)?s.required as string[]:[]);return `{\n${Object.entries(p).map(([k,v])=>`  ${JSON.stringify(k)}${r.has(k)?"":"?"}: ${tsType(v as Schema)};`).join("\n")}\n}`;} if(Array.isArray(s.enum)) return s.enum.map(x=>JSON.stringify(x)).join(" | "); if(t.includes("integer")||t.includes("number"))return"number"; if(t.includes("null"))return t.filter(x=>x!=="null").map(x=>tsType({...s,type:x})).join(" | ")+" | null"; return t[0]||"unknown"; }
export function generateZod(schema:Schema,name="Payload"):string { return `import { z } from "zod";\n\nexport const ${name}Schema = ${zod(schema)};\nexport type ${name} = z.infer<typeof ${name}Schema>;`; }
function zod(s:Schema):string { const t=types(s); let x="z.unknown()"; if(Array.isArray(s.enum)&&s.enum.every(v=>typeof v === "string"))x=`z.enum([${s.enum.map(v=>JSON.stringify(v)).join(", ")}])`; else if(t.includes("object")){const p=(s.properties as Schema|undefined)??{},r=new Set(Array.isArray(s.required)?s.required as string[]:[]);x=`z.object({ ${Object.entries(p).map(([k,v])=>`${JSON.stringify(k)}: ${zod(v as Schema)}${r.has(k)?"":".optional()"}`).join(", ")} })`;} else if(t.includes("array"))x=`z.array(${zod((s.items as Schema) ?? {})})`; else if(t.includes("string"))x="z.string()"; else if(t.includes("integer"))x="z.number().int()"; else if(t.includes("number"))x="z.number()"; else if(t.includes("boolean"))x="z.boolean()"; else if(t.includes("null"))x="z.null()"; return x; }
