// Small, separate synthetic control fixture. No live financial system is connected.
export type ControlRecord={id:string;entity:string;period:string;account:string;currency:string;amount:number};
export type QualityState={support:ControlRecord[];revision:number;checkedRevision:number;runs:number};
export type Rule="amount"|"duplicate"|"missing"|"unexpected"|"period"|"currency"|"account"|"entity";
export type Finding={rule:Rule;id:string;title:string;expected:string;observed:string;difference?:number;message:string;blocking:boolean};
export const ledger:ControlRecord[]=[
 {id:"GL-2105",entity:"Aurelia Gulf",period:"Sep 2026",account:"4000 · Revenue",currency:"USD",amount:1832000},
 {id:"GL-3105",entity:"Aurelia Asia",period:"Sep 2026",account:"5000 · Direct costs",currency:"USD",amount:812000},
 {id:"GL-1105",entity:"Aurelia Europe",period:"Sep 2026",account:"6100 · Operating costs",currency:"USD",amount:447000},
 {id:"GL-2104",entity:"Aurelia Gulf",period:"Aug 2026",account:"4000 · Revenue",currency:"USD",amount:1790000},
 {id:"GL-1104",entity:"Aurelia Europe",period:"Aug 2026",account:"4000 · Revenue",currency:"USD",amount:2420000}
];
// Separately authored supporting-export fixture; not calculated from the ledger.
export const verifiedSupport:ControlRecord[]=[
 {id:"GL-2105",entity:"Aurelia Gulf",period:"Sep 2026",account:"4000 · Revenue",currency:"USD",amount:1832000},
 {id:"GL-3105",entity:"Aurelia Asia",period:"Sep 2026",account:"5000 · Direct costs",currency:"USD",amount:812000},
 {id:"GL-1105",entity:"Aurelia Europe",period:"Sep 2026",account:"6100 · Operating costs",currency:"USD",amount:447000},
 {id:"GL-2104",entity:"Aurelia Gulf",period:"Aug 2026",account:"4000 · Revenue",currency:"USD",amount:1790000},
 {id:"GL-1104",entity:"Aurelia Europe",period:"Aug 2026",account:"4000 · Revenue",currency:"USD",amount:2420000}
];
export const initialQuality:QualityState={support:verifiedSupport.map(r=>r.id==="GL-2105"?{...r,amount:1844500}:{...r}),revision:0,checkedRevision:0,runs:1};
export const ruleLabels:Record<Rule,string>={amount:"Amount reconciliation",duplicate:"Duplicate references",missing:"Missing supporting records",unexpected:"Unmatched supporting records",period:"Reporting period",currency:"Currency consistency",account:"Account classification",entity:"Entity consistency"};
export const usd=(v:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(v);
export function inspectQuality(support:ControlRecord[]):Finding[]{
 const findings:Finding[]=[];
 const add=(rule:Rule,id:string,expected:string,observed:string,message:string,difference?:number)=>findings.push({rule,id,title:ruleLabels[rule],expected,observed,message,difference,blocking:true});
 for(const l of ledger){
  const matches=support.filter(s=>s.id===l.id);
  if(!matches.length){add("missing",l.id,"1 supporting record","0 records","Obtain the missing supporting document and verify its reference.");continue;}
  if(matches.length>1){add("duplicate",l.id,"1 supporting record",matches.length+" records","Review duplicate references before including this item. Amount comparison is suspended until matching is unambiguous.");continue;}
  const s=matches[0];
  for(const field of ["entity","period","currency","account"] as const)if(l[field]!==s[field])add(field,l.id,l[field],s[field],"Confirm the correct "+field+" using the original evidence; do not silently overwrite the record.");
  // Amounts only comparable when currencies match; zero-cent tolerance in this fixture.
  if(l.currency===s.currency){const delta=(Math.round(s.amount*100)-Math.round(l.amount*100))/100;if(delta!==0)add("amount",l.id,usd(l.amount),usd(s.amount),"Review the supporting export against the ledger. Verify timing, postings and adjustments before deciding which source is correct.",delta);}
 }
 for(const id of new Set(support.filter(s=>!ledger.some(l=>l.id===s.id)).map(s=>s.id)))add("unexpected",id,"Matching ledger reference","No ledger match","Investigate whether the supporting item is outside the reporting scope or missing from the ledger.");
 return findings;
}
export function ready(q:QualityState){return q.revision===q.checkedRevision&&inspectQuality(q.support).length===0;}
export function runQuality(q:QualityState):QualityState{return {...q,checkedRevision:q.revision,runs:q.runs+1};}
export function modifySupport(q:QualityState,support:ControlRecord[]):QualityState{return {...q,support,revision:q.revision+1};}
export function restoreReference(q:QualityState,id:string):QualityState{
 const match=verifiedSupport.find(r=>r.id===id);return modifySupport(q,[...q.support.filter(s=>s.id!==id),...(match?[{...match}]:[])]);
}
export function inject(q:QualityState,rule:Rule,id:string,amount=12500):QualityState{
 const baseline=verifiedSupport.find(r=>r.id===id);if(!baseline)return q;
 const others=q.support.filter(s=>s.id!==id);const s={...baseline};
 switch(rule){
 case "missing":return modifySupport(q,others);
 case "duplicate":return modifySupport(q,[...others,s,{...s}]);
 case "unexpected":return modifySupport(q,[...others,s,{...s,id:"UNMATCHED-"+id}]);
 case "amount":s.amount+=amount;break;
 case "period":s.period=s.period==="Sep 2026"?"Aug 2026":"Sep 2026";break;
 case "currency":s.currency="EUR";break;
 case "account":s.account="9999 · Unmapped";break;
 case "entity":s.entity=s.entity==="Aurelia Europe"?"Aurelia Gulf":"Aurelia Europe";break;
 }
 return modifySupport(q,[...others,s]);
}
export function qualitySummary(q:QualityState){const findings=inspectQuality(q.support);return q.revision!==q.checkedRevision?"Source files changed. Run the controls again before relying on the results.":findings.length?findings.length+" blocking finding(s): "+findings.map(f=>f.id+" — "+f.title+(f.difference!==undefined?" ("+usd(f.difference)+")":"")).join("; ")+". Reporting approval is blocked until evidence is corrected and rechecked.":"All eight sample control rules passed. Finance must still review and approve the report.";}
