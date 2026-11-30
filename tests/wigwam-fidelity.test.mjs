import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const base="app/demos/wigwam-finance/";
const ui=readFileSync(base+"MeetingPresentation.tsx","utf8");
const route=readFileSync(base+"page.tsx","utf8");
test("Two requested workflows and human authority",()=>{
 assert.match(route,/return <MeetingPresentation\/>/);
 for(const x of ["Invoice reader","Company & coding","PO match","Xero hand-off","Exception alerts","ShareFinance","Monday.com","ApprovalMax"])assert.ok(ui.includes(x),x);
 assert.match(ui,/Finance handles exceptions manually in the core scope/);
 assert.match(ui,/No Rig integration included/);
 assert.match(ui,/No real Xero write or payment occurred/);
 assert.match(ui,/No email was sent/);
 assert.match(ui,/Duplicate — blocked/);
 assert.doesNotMatch(ui,/\b(?:Nick|Luke|Luc|Sarah|Sara|Jen)\b/i);
});
test("Explicit core scope and separately selectable optional actions",()=>{
 for(const x of ["Supplier correction agent","Invoice follow-up agent","PO resolution agent","PO follow-up agent","Core implementation","Selected optional agents","Three months"])assert.ok(ui.toLowerCase().includes(x.toLowerCase()),x);
 assert.match(ui,/core=foundation\+\(ap\?4500:0\)\+\(po\?2500:0\)/);
 assert.match(ui,/at=am&&apTrack/);
 assert.match(ui,/pt=pm&&poTrack/);
 assert.match(ui,/Capacity-value payback/);
 assert.match(ui,/Cash conversion defaults to zero/);
 assert.match(ui,/Ask finance assistant/);
 assert.match(ui,/not a live AI connection/);
 assert.match(ui,/Custom platform & integrations/);
 assert.match(ui,/three months of post-launch support/);
});
