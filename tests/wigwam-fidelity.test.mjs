import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const ui=readFileSync("app/demos/wigwam-finance/MeetingPresentation.tsx","utf8");
test("Two independent evidence comparisons and restricted corrections",()=>{
 for(const x of ["Invoice Processing Agent","Invoice Validation & Control Agent · Hubdoc","Invoice Validation & Control Agent · Xero","PO Matching Agent","Exception Alerts Agent","PDF → SharePoint → Power Automate → Hubdoc → Xero","Actual Xero invoice → Monday.com PO","Simulate manual correction in Hubdoc","Approve & simulate Xero correction","Locked record","No email was sent","No supplier action justified","Scripted local responses","ApprovalMax"])assert.ok(ui.includes(x),x);
 assert.match(ui,/comparisons\(st.pdf,st.hubdoc\):comparisons\(st.hubdoc,st.xero\)/);
 assert.match(ui,/st.published&&passed\("hubdoc"\)/);
 assert.match(ui,/withMail&&external/);
 assert.match(ui,/withMail&&withFollow&&st.sent/);
 assert.match(ui,/x=st.xero,found=/);
 assert.match(ui,/hidden=\{page!==4\}/);
});
test("Calibration, bespoke delivery and commercial boundaries",()=>{
 for(const x of ["1,000 historical invoices","held-out evaluation set","shadow mode","finance sign-off","Three months of post-launch support","quoteRange","Rig is not required or priced","Both workflows + all action agents"])assert.ok(ui.includes(x),x);
 assert.doesNotMatch(ui,/What could this save your team\?|Capacity-value payback/);
 assert.match(ui,/coreLow=\(ap\|\|po\?6000:0\)\+\(ap\?4000:0\)\+\(po\?2000:0\)/);
});
