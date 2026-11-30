import * as core from "@actions/core";
import { readFileSync } from "node:fs";
import { compare, parseJson } from "@payloadproof/core";

async function run() {
  try {
    const baseline=parseJson(readFileSync(core.getInput("baseline"),"utf8")) as Record<string,unknown>;
    const candidate=parseJson(readFileSync(core.getInput("candidate"),"utf8")) as Record<string,unknown>;
    const report=compare(baseline,candidate,core.getInput("direction") as "request"|"response");
    await core.summary.addCodeBlock(JSON.stringify(report,null,2),"json").write();
    if(report.status!=="pass") core.setFailed(`PayloadProof ${report.status}: ${report.findings.length} finding(s)`);
  } catch(error) { core.setFailed((error as Error).message); }
}
void run();
