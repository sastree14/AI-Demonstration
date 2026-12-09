import {rows as demoRows,labels as financeLabels,type Metric} from "./financeCockpitData";
export type LedgerRow={month:string;country:string;division:string;revenue:number;budget:number;cost:number;opex:number;cash:number};
export const labels=financeLabels;
export type {Metric};
export type Group="month"|"country"|"division";
export type Scope={from:string;to:string;country:string;division:string};
export type Chart={metric:Metric;group:Group;style:"trend"|"bars"};
export type Draft={title:string;subtitle:string;scope:Scope;metrics:Metric[];charts:Chart[];sections:{title:string;body:string}[]};
export const metrics=Object.keys(labels) as Metric[];
export const ratio=(m:Metric)=>["margin","grossMargin","variancePct","costRatio","opexRatio"].includes(m);
export function format(n:number,m:Metric,currency="USD"){return ratio(m)?n.toFixed(1)+"%":new Intl.NumberFormat("en-US",{style:"currency",currency,maximumFractionDigits:0}).format(n)}
const names=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const sample:LedgerRow[]=demoRows.map(r=>({...r,month:r.month.slice(-4)+"-"+String(names.indexOf(r.month.slice(0,3))+1).padStart(2,"0")})).map(({month,country,division,revenue,budget,cost,opex,cash})=>({month,country,division,revenue,budget,cost,opex,cash}));
export const monthLabel=(m:string)=>names[Number(m.slice(5,7))-1]+" "+m.slice(0,4);
export const unique=(data:LedgerRow[],key:"month"|"country"|"division")=>Array.from(new Set(data.map(r=>r[key]))).sort();
export const filterRows=(data:LedgerRow[],scope:Scope)=>data.filter(r=>r.month>=scope.from&&r.month<=scope.to&&(scope.country==="all"||scope.country===r.country)&&(scope.division==="all"||scope.division===r.division));
export function summarize(data:LedgerRow[],closing?:string){
 const last=closing||unique(data,"month").at(-1);
 const t=data.reduce((a,r)=>({revenue:a.revenue+r.revenue,budget:a.budget+r.budget,cost:a.cost+r.cost,opex:a.opex+r.opex,cash:a.cash+(r.month===last?r.cash:0)}),{revenue:0,budget:0,cost:0,opex:0,cash:0});
 const gross=t.revenue-t.cost,ebitda=gross-t.opex,variance=t.revenue-t.budget;
 return {...t,gross,ebitda,variance,margin:t.revenue?ebitda/t.revenue*100:0,grossMargin:t.revenue?gross/t.revenue*100:0,variancePct:t.budget?variance/t.budget*100:0,costRatio:t.revenue?t.cost/t.revenue*100:0,opexRatio:t.revenue?t.opex/t.revenue*100:0,totalCosts:t.cost+t.opex};
}
export function series(data:LedgerRow[],chart:Chart){const last=unique(data,"month").at(-1);const values=unique(data,chart.group).map(key=>({key,label:chart.group==="month"?monthLabel(key):key,value:summarize(data.filter(r=>r[chart.group]===key),chart.group==="month"?key:last)[chart.metric]}));return chart.group==="month"?values:values.sort((a,b)=>b.value-a.value)}
export function validRows(value:unknown):LedgerRow[] {
 if(!Array.isArray(value)||!value.length||value.length>1500)throw Error("Upload between 1 and 1,500 monthly records.");
 const out:LedgerRow[]=value.map((raw,i)=>{
  if(!raw||typeof raw!=="object")throw Error("Invalid row "+(i+1));
  const r=raw as Record<string,unknown>, text=(k:string)=>{const s=r[k];if(typeof s!=="string"||!s.trim()||s.length>80||s.trim().toLowerCase()==="all")throw Error("Invalid "+k+" at row "+(i+1));return s.trim()};
  const month=text("month");if(!/^20\d{2}-(0[1-9]|1[0-2])$/.test(month))throw Error("Use YYYY-MM dates at row "+(i+1));
  const number=(k:string)=>{const n=r[k];if(typeof n!=="number"||!Number.isFinite(n)||Math.abs(n)>1e12)throw Error("Missing or invalid "+k+" at row "+(i+1));return n};
  return {month,country:text("country"),division:text("division"),revenue:number("revenue"),budget:number("budget"),cost:number("cost"),opex:number("opex"),cash:number("cash")};
 });
 const ids=new Set<string>();for(const r of out){const id=JSON.stringify([r.month,r.country,r.division]);if(ids.has(id))throw Error("Duplicate month / country / business line: "+id+". Aggregate the records first; cash must be a monthly closing balance.");ids.add(id)}
 if(unique(out,"month").length>60||unique(out,"country").length>50||unique(out,"division").length>50)throw Error("Demo limits: 60 months, 50 countries and 50 business lines.");
 return out;
}
export const fields=["month","country","division","revenue","budget","cost","opex","cash"] as const;
function parseMonth(v:unknown){if(v instanceof Date&&!Number.isNaN(v.getTime()))return v.toISOString().slice(0,7);const s=String(v??"").trim();if(/^20\d{2}-(0[1-9]|1[0-2])(?:-\d{2})?$/.test(s))return s.slice(0,7);const m=/^([A-Za-z]{3})\s+(20\d{2})$/.exec(s);if(m&&names.includes(m[1]))return m[2]+"-"+String(names.indexOf(m[1])+1).padStart(2,"0");return s}
export function fromTable(table:unknown[][]):LedgerRow[]{
 if(table.length<2)throw Error("The file has no records.");
 const header=table[0].map(x=>String(x??"").trim().toLowerCase().replace(/^\uFEFF/,""));
 const indices=fields.map(k=>header.indexOf(k));if(indices.some(i=>i<0))throw Error("Required headers: "+fields.join(", ")+". Download the example CSV.");
 if(new Set(header).size!==header.length)throw Error("Duplicate column names.");
 return validRows(table.slice(1).filter(row=>row.some(v=>v!==null&&v!==undefined&&String(v).trim()!=="")).map((row,i)=>Object.fromEntries(fields.map((k,j)=>{
  const raw=row[indices[j]];
  if(k==="month")return [k,parseMonth(raw)];
  if(k==="country"||k==="division")return [k,String(raw??"").trim()];
  if(typeof raw==="number")return [k,raw];
  const s=String(raw??"").trim();if(!/^-?\d+(?:\.\d+)?$/.test(s))throw Error("Invalid "+k+" on spreadsheet row "+(i+2)+". Use decimal points and no currency symbols.");
  return [k,Number(s)];
 }))));
}
export function parseCsv(text:string):string[][]{
 const first=text.split(/\r?\n/,1)[0];const sep=first.split(";").length>first.split(",").length?";":",";
 const out:string[][]=[];let row:string[]=[],field="",quoted=false;
 for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else if(quoted||!field)quoted=!quoted;else throw Error("Malformed CSV quote.");}else if(!quoted&&ch===sep){row.push(field);field="";}else if(!quoted&&(ch==="\r"||ch==="\n")){if(ch==="\r"&&text[i+1]==="\n")i++;row.push(field);out.push(row);row=[];field="";}else field+=ch;}
 if(quoted)throw Error("Unclosed CSV quote.");if(field||row.length){row.push(field);out.push(row)}return out;
}
export const exampleCsv=fields.join(",")+"\n2026-07,Spain,Services,125000,120000,72000,21000,35000\n2026-08,Spain,Services,137000,130000,75000,22000,40000\n2026-09,Spain,Services,129000,135000,78000,23000,39000\n2026-07,Germany,Products,210000,215000,120000,40000,65000\n2026-08,Germany,Products,240000,225000,135000,41000,71000\n2026-09,Germany,Products,230000,240000,130000,42000,69000\n";
