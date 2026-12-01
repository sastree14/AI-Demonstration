import test from "node:test";
import assert from "node:assert/strict";
import {initialQuality,inspectQuality,runQuality,inject,restoreReference,modifySupport,verifiedSupport,ready,qualitySummary} from "../lib/dataQuality.ts";
const clean=()=>runQuality(modifySupport(initialQuality,verifiedSupport.map(r=>({...r}))));
test("initial discrepancy calculated from independent inputs",()=>{const f=inspectQuality(initialQuality.support);assert.equal(f.length,1);assert.equal(f[0].id,"GL-2105");assert.equal(f[0].difference,12500);assert.equal(ready(initialQuality),false)});
for(const rule of ["amount","duplicate","missing","unexpected","period","currency","account","entity"]){
 test("detects "+rule+" and requires a fresh check",()=>{let q=inject(clean(),rule,"GL-2105",2750.25);assert.equal(ready(q),false);assert.match(qualitySummary(q),/Source files changed/);q=runQuality(q);const f=inspectQuality(q.support);assert.equal(f.length,1);assert.equal(f[0].rule,rule);if(rule==="amount")assert.equal(f[0].difference,2750.25);q=restoreReference(q,f[0].id);assert.equal(ready(q),false);assert.equal(ready(runQuality(q)),true);});
}
test("checks multiple independent findings and skips comparison if currencies differ",()=>{let q=inject(clean(),"currency","GL-2105");q=inject(q,"duplicate","GL-3105");assert.deepEqual(inspectQuality(q.support).map(f=>f.rule),["currency","duplicate"]);});
test("negative amount differences are retained",()=>{const q=inject(clean(),"amount","GL-2105",-1750);assert.equal(inspectQuality(q.support)[0].difference,-1750);});
