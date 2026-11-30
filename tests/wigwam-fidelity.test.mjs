import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const base="app/demos/wigwam-finance/";
const ui=readFileSync(base+"MeetingPresentation.tsx","utf8");
const route=readFileSync(base+"page.tsx","utf8");
test("Public entry is the focused six-part AP and PO proposal",()=>{
 assert.match(route,/return <MeetingPresentation\/>/);
 assert.match(ui,/const tabs=\["Scope & priorities","Supplier invoices","Purchase order matching","Rig architecture","Interactive workspace","Delivery & investment"\]/);
 assert.match(ui,/SharePoint → Power Automate → Hubdoc/);
 assert.match(ui,/Monday\.com/);
 assert.match(ui,/Investor reporting and bank reconciliation are deliberately excluded/);
 assert.doesNotMatch(ui,/Questions arising from the workflow|workflowQuestionGroups|function Questions/);
 assert.doesNotMatch(ui,/\b(?:Nick|Luke|Luc|Sarah|Sara|Jen)\b/i);
});
test("Rig first, controlled operational writes and finance authority",()=>{
 assert.match(ui,/Rig-first · preferred/);
 assert.match(ui,/Reading warehouse data does not by itself grant source-system write permissions/);
 assert.match(ui,/Original invoice evidence stays unchanged/);
 assert.match(ui,/Approval and payment remain with authorised people/);
 assert.match(ui,/No email was sent/);
 assert.match(ui,/No real Xero write or payment occurred/);
 assert.match(ui,/ready=checked&&entityOK&&codingOK&&!duplicate&&\(poOK\|\|eligibleNoPO\)/);
 assert.match(ui,/disabled=\{!canEdit\|\|!ready\|\|!approved\}/);
});
test("Commercial estimate clearly distinguishes included support and dependencies",()=>{
 assert.match(ui,/not a binding quotation/);
 assert.match(ui,/Two months of post-launch support/);
 assert.match(ui,/£0 additional/);
 assert.match(ui,/applicable taxes/);
 assert.match(ui,/Final scope, access, price, acceptance and support terms to be agreed/);
});
