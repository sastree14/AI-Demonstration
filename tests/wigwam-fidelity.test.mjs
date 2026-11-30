import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const base="app/demos/wigwam-finance/";
const ui=readFileSync(base+"MeetingPresentation.tsx","utf8");
const route=readFileSync(base+"page.tsx","utf8");
test("Public entry is the focused six-part AP and PO proposal",()=>{
 assert.match(route,/return <MeetingPresentation\/>/);
 assert.match(ui,/const tabs=\["Scope & priorities","Supplier invoices","Purchase order matching","System architecture","Interactive workspace","Delivery & investment"\]/);
 assert.match(ui,/SharePoint → Power Automate → Hubdoc/);
 assert.match(ui,/Monday\.com/);
 assert.match(ui,/Investor reporting and bank reconciliation are deliberately excluded/);
 assert.doesNotMatch(ui,/Questions arising from the workflow|workflowQuestionGroups|function Questions/);
 assert.doesNotMatch(ui,/\b(?:Nick|Luke|Luc|Sarah|Sara|Jen)\b/i);
});
test("Direct operational integration and finance authority",()=>{
 assert.match(ui,/Rig is not required for initial delivery/);
 assert.match(ui,/No Rig integration is priced here/);
 assert.match(ui,/Original invoice evidence stays unchanged/);
 assert.match(ui,/Approval and payment remain with authorised people/);
 assert.match(ui,/No email was sent/);
 assert.match(ui,/No real Xero write or payment occurred/);
 assert.match(ui,/ready=checked&&entityOK&&codingOK&&!duplicate&&\(poOK\|\|eligibleNoPO\)/);
 assert.match(ui,/disabled=\{!canEdit\|\|!ready\|\|!approved\|\|level===1\}/);
});
test("Commercial estimate clearly distinguishes included support and dependencies",()=>{
 assert.match(ui,/not a binding quotation/);
 assert.match(ui,/Two months of post-launch support/);
 assert.match(ui,/£0 additional/);
 assert.match(ui,/applicable taxes/);
 assert.match(ui,/Capacity-value payback/);
 assert.match(ui,/Avoid double counting/);
 assert.match(ui,/Cash conversion defaults to 0%/);
 assert.match(ui,/Simulate supplier reply received/);
});
