import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const base="app/demos/wigwam-finance/";
const ui=readFileSync(base+"MeetingPresentation.tsx","utf8");
test("Core and optional agent execution and finance controls",()=>{
 for(const x of ["Invoice Reader Agent","Company & Coding Agent","PO Matching Agent","Exception Alerts Agent","Xero Hand-off Agent","Supplier Correction Agent","Invoice Follow-up Agent","PO Resolution Agent","PO Follow-up Agent","Run agent","Execution result","Recorded agent activity","Finance assistant","ApprovalMax"])assert.ok(ui.includes(x),x);
 assert.match(ui,/No real Xero write or payment occurred/);
 assert.match(ui,/No email was sent/);
 assert.match(ui,/validated&&st.reviewed&&!st.posted/);
 assert.match(ui,/Duplicate/);
 assert.match(ui,/Scripted local responses, not a live AI connection/);
 assert.match(ui,/hidden=\{page!==4\}/);
});
test("Indicative range, custom platform and included support",()=>{
 for(const x of ["quoteRange","Custom platform & operational integrations","Tailor the agents to your team","Technical documentation","User manuals & training","Three months of post-launch support","Rig is not required or priced"])assert.ok(ui.includes(x),x);
 assert.doesNotMatch(ui,/What could this save your team\?|Capacity-value payback|Adjust the assumptions and see the calculation/);
 assert.match(ui,/coreLow=\(ap\|\|po\?6000:0\)\+\(ap\?4000:0\)\+\(po\?2000:0\)/);
});
