#!/usr/bin/env node
import { Command } from "commander";
import { readFileSync, writeFileSync } from "node:fs";
import { compare, generateTypeScript, generateZod, inferSchema, parseJson } from "@payloadproof/core";
const program = new Command().name("payloadproof").description("Offline API contract regression guard").version("0.1.0");
const json = (file:string) => parseJson(readFileSync(file,"utf8")) as Record<string,unknown>;
program.command("compare <baseline> <candidate>").option("-d, --direction <direction>","request or response","response").option("--json","machine output").action((baseline,candidate,opts)=>{try {const r=compare(json(baseline),json(candidate),opts.direction); console.log(opts.json?JSON.stringify(r,null,2):r.findings.map(f=>`${f.severity} ${f.id} ${f.path}: ${f.message}`).join("\n")||"SAFE: no supported semantic change"); process.exitCode=r.status==="pass"?0:r.status==="incomplete"?3:1;}catch(e){console.error(`Error: ${(e as Error).message}`);process.exitCode=2;}});
program.command("infer <payload>").action(file=>console.log(JSON.stringify(inferSchema(json(file)),null,2)));
program.command("generate <kind> <schema>").option("-n, --name <name>","type name","Payload").option("-o, --output <file>").action((kind,file,o)=>{const result=kind==="typescript"?generateTypeScript(json(file),o.name):kind==="zod"?generateZod(json(file),o.name):undefined;if(!result)throw new Error("kind must be typescript or zod");if(o.output)writeFileSync(o.output,result);else console.log(result);});
program.parse();
