import {createRequire} from 'node:module';
import {writeFileSync} from 'node:fs';
import {cases} from './corpus.mjs';
import {compare} from '../packages/core/dist/index.js';
const Ajv=createRequire(new URL('../packages/core/package.json',import.meta.url))('ajv');
const validator=new Ajv({strict:false, ownProperties:true});
const split=process.argv[2] ?? 'all';
if(!['all','development','holdout'].includes(split)) throw Error('Unknown split');
const rows=cases.filter(c=>split==='all'||c.split===split).map(c=>{
  const report=compare(c.baseline,c.candidate,c.direction);
  const actual=report.status==='incomplete'?'INCOMPLETE':report.status==='fail'?'BREAKING':
    report.findings.some(f=>f.severity==='WARNING')?'WARNING':'SAFE';
  const proofs=report.findings.filter(f=>Object.hasOwn(f,'proof')).map(f=>{
    const old=validator.validate(c.baseline,f.proof), next=validator.validate(c.candidate,f.proof);
    return {value:f.proof,valid:c.direction==='request'?old&&!next:next&&!old};
  });
  return {id:c.id,split:c.split,expected:c.expected,actual,ruleIds:report.findings.map(f=>f.id),proofs};
});
function metrics(rows){
  const expected=rows.filter(r=>r.expected==='BREAKING'), predicted=rows.filter(r=>r.actual==='BREAKING');
  const tp=predicted.filter(r=>r.expected==='BREAKING').length, unsupported=rows.filter(r=>r.expected==='INCOMPLETE');
  const proofs=rows.flatMap(r=>r.proofs);
  const rate=(n,d)=>({numerator:n,denominator:d,rate:d?n/d:null});
  return {precision:rate(tp,predicted.length),recall:rate(tp,expected.length),
    accuracy:rate(rows.filter(r=>r.actual===r.expected).length,rows.length),
    falseSafe:rate(expected.filter(r=>['WARNING','SAFE'].includes(r.actual)).length,expected.length),
    incomplete:rate(rows.filter(r=>r.actual==='INCOMPLETE').length,rows.length),
    unsupportedDetection:rate(unsupported.filter(r=>r.actual==='INCOMPLETE').length,unsupported.length),
    witnessCoverage:rate(expected.filter(r=>r.proofs.some(p=>p.valid)).length,expected.length),
    witnessCorrectness:rate(proofs.filter(p=>p.valid).length,proofs.length)};
}
const summary=metrics(rows);
writeFileSync(new URL(process.argv[3]??'results.json',import.meta.url),JSON.stringify({split,summary,rows},null,2)+'\n');
console.log(summary);
if(rows.some(r=>r.actual!==r.expected || r.proofs.some(p=>!p.valid) ||
  (r.expected==='BREAKING' && !r.proofs.some(p=>p.valid))))process.exitCode=1;
