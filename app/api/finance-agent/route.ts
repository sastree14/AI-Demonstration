import {timingSafeEqual} from "node:crypto";
import {rows,totals,markets,divisions,sources,labels,currencies,type Metric} from "@/lib/financeCockpitData";
import {reportingPeriods} from "@/lib/reportingPeriods";

export const runtime="nodejs";
export const maxDuration=60;
const groups=["month","country","division","source","region"] as const;
const regions=["all","europe","gulf","asia"];
const countryNames=Object.values(markets).flat();
const metricNames=Object.keys(labels);
const periods=reportingPeriods.map(p=>p.id);
const templates=["Executive financial report","CFO daily brief","Q3 board pack","Monthly management report","Income statement","Executive commentary","Recurring reporting template"];
const agents=["Executive Coordinator","Finance Analyst","Data Quality Analyst","Board Pack Editor","Workflow Operator"];
type Obj=Record<string,unknown>;
type Scope={period:string;entity:string;countries:string[];division:string;source:string;currency:keyof typeof currencies};
type Message={role:string;content?:string|null;tool_calls?:{id:string;type:string;function:{name:string;arguments:string}}[];tool_call_id?:string};
const obj=(x:unknown):Obj=>x&&typeof x==="object"&&!Array.isArray(x)?x as Obj:{};
const pick=(x:unknown,allowed:readonly string[],fallback:string)=>typeof x==="string"&&allowed.includes(x)?x:fallback;
const list=(x:unknown,allowed:readonly string[],max=20)=>Array.isArray(x)?[...new Set(x.filter((v):v is string=>typeof v==="string"&&allowed.includes(v)))].slice(0,max):[];
const str=(x:unknown,max:number)=>typeof x==="string"?x.slice(0,max):"";
const enumProp=(values:readonly string[])=>({type:"string",enum:values});
const scopeProps={period:enumProp(periods),entity:enumProp(regions),countries:{type:"array",items:enumProp(countryNames),maxItems:20},division:enumProp(["all",...divisions]),source:enumProp(["all",...sources]),currency:enumProp(Object.keys(currencies))};
function scopeOf(a:Obj,base:Scope):Scope {
 const entity=pick(a.entity,regions,base.entity);
 const countries=a.countries===undefined?(entity===base.entity?base.countries:[]):list(a.countries,countryNames);
 return {period:pick(a.period,periods,base.period),entity,countries,division:pick(a.division,["all",...divisions],base.division),source:pick(a.source,["all",...sources],base.source),currency:pick(a.currency,Object.keys(currencies),base.currency) as Scope["currency"]};
}
function select(s:Scope){
 const months=reportingPeriods.find(p=>p.id===s.period)!.months;
 const data=rows.filter(r=>months.includes(r.month)&&(s.entity==="all"||s.entity===r.region)&&(!s.countries.length||s.countries.includes(r.country))&&(s.division==="all"||s.division===r.division)&&(s.source==="all"||s.source===r.source));
 const last=months.filter(m=>data.some(r=>r.month===m)).at(-1);
 return {data,last};
}
const ratios=["margin","grossMargin","variancePct","costRatio","opexRatio"];
function values(data:typeof rows,last:string|undefined,s:Scope,metrics:string[]){
 if(!data.length)return null;
 const t=totals(data,last);
 return Object.fromEntries(metrics.map(m=>[m,Math.round(t[m as Metric]*(ratios.includes(m)?1:currencies[s.currency])*100)/100]));
}
const tool=(name:string,description:string,properties:Obj,required:string[]=[])=>({type:"function",function:{name,description,parameters:{type:"object",properties,required,additionalProperties:false}}});
const metricProp={type:"array",items:enumProp(metricNames),minItems:1,maxItems:8};
const tools=[
 tool("financial_snapshot","Calculate verified financial metrics from the synthetic ledger. Optional grouping returns every group. Cash is a closing snapshot; ratios are percent.",{...scopeProps,metrics:metricProp,group:enumProp(groups)},["metrics"]),
 tool("compare_periods","Compare two reporting periods in the same scope using exact ledger calculations.",{...scopeProps,period:enumProp(periods),comparisonPeriod:enumProp(periods),metrics:metricProp},["period","comparisonPeriod","metrics"]),
 tool("simulate_scenario","Calculate hypothetical revenue, direct costs and operating expense changes; never changes the ledger.",{...scopeProps,revenueChange:{type:"number",minimum:-100,maximum:100},costChange:{type:"number",minimum:-100,maximum:100},opexChange:{type:"number",minimum:-100,maximum:100}},[]),
 tool("inspect_controls","Read the demo reconciliation and source status; no real approvals or integrations.",{}),
 tool("propose_view","Propose a dashboard or report configuration for user confirmation. Never applies, approves or distributes a report.",{...scopeProps,metrics:metricProp,group:enumProp(groups),mode:enumProp(["overview","report","controls","sources"]),report:enumProp(templates)},["mode"])
];
export async function POST(req:Request){
 const secret=process.env.FINANCE_DEMO_ACCESS_CODE;
 const token=process.env.AI_GATEWAY_API_KEY||process.env.VERCEL_OIDC_TOKEN;
 const model=process.env.AI_GATEWAY_MODEL;
 if(!secret||secret.length<16||!token||!model)return Response.json({error:"Live AI is not configured on this preview."},{status:503});
 const supplied=req.headers.get("authorization")?.replace(/^Bearer /,"")||"";
 const a=Buffer.from(supplied),b=Buffer.from(secret);
 if(a.length!==b.length||!timingSafeEqual(a,b))return Response.json({error:"Invalid preview access code."},{status:401});
 if(Number(req.headers.get("content-length")||0)>24000)return Response.json({error:"Request too large."},{status:413});
 let input:Obj;
 try{const raw=await req.text();if(raw.length>24000)return Response.json({error:"Request too large."},{status:413});input=obj(JSON.parse(raw));}catch{return Response.json({error:"Invalid request."},{status:400});}
 const question=str(input.question,2000).trim();
 if(!question)return Response.json({error:"A question is required."},{status:400});
 const base=scopeOf(obj(input.scope),{period:"q3",entity:"all",countries:[],division:"all",source:"all",currency:"USD"});
 const agent=pick(input.agent,agents,agents[0]);
 const trace:string[]=[];
 let proposal:Obj|null=null;
 const execute=(name:string,raw:unknown)=>{
  const args=obj(raw),s=scopeOf(args,base),{data,last}=select(s),metrics=list(args.metrics,metricNames,8);
  const ms=metrics.length?metrics:["revenue","ebitda","margin"];
  if(name==="financial_snapshot"){
   const group=pick(args.group,groups,"");
   const breakdown=group?Array.from(new Set(data.map(r=>r[group as typeof groups[number]]))).map(key=>({key,metrics:values(data.filter(r=>r[group as typeof groups[number]]===key),group==="month"?key:last,s,ms)})):undefined;
   return {scope:s,records:data.length,metrics:values(data,last,s,ms),breakdown};
  }
  if(name==="compare_periods"){
   if(typeof args.comparisonPeriod!=="string"||!periods.includes(args.comparisonPeriod))return {error:"Choose an available comparison period."};
   const prior={...s,period:args.comparisonPeriod},p=select(prior),cur=values(data,last,s,ms),prev=values(p.data,p.last,prior,ms);
   return {scope:s,comparison:prior.period,current:cur,previous:prev,delta:cur&&prev?Object.fromEntries(ms.map(m=>[m,Math.round((cur[m]-prev[m])*100)/100])):null,deltaUnits:"Currency units for money; percentage points for ratios."};
  }
  if(name==="simulate_scenario"){
   const change=(x:unknown)=>typeof x==="number"&&Number.isFinite(x)&&x>=-100&&x<=100?x:0;
   if(!data.length)return {error:"No matching records."};
   const baseline=totals(data,last),revenue=baseline.revenue*(1+change(args.revenueChange)/100),cost=baseline.cost*(1+change(args.costChange)/100),opex=baseline.opex*(1+change(args.opexChange)/100),ebitda=revenue-cost-opex,fx=currencies[s.currency];
   const round=(n:number)=>Math.round(n*100)/100;
   return {scope:s,assumptions:{revenueChange:change(args.revenueChange),costChange:change(args.costChange),opexChange:change(args.opexChange)},baseline:{ebitda:round(baseline.ebitda*fx),margin:round(baseline.margin)},scenario:{revenue:round(revenue*fx),cost:round(cost*fx),opex:round(opex*fx),ebitda:round(ebitda*fx),margin:revenue?round(ebitda/revenue*100):null},ebitdaDelta:round((ebitda-baseline.ebitda)*fx),note:"Hypothesis only; no source records changed."};
  }
  if(name==="inspect_controls")return {reconciliation:input.resolved===true?"Reviewed in demo":"QA-17 open; publication blocked",approval:"Human review required; no actual publication",sources,synthetic:true};
  if(name==="propose_view"){
   proposal={...s,metrics:ms,group:pick(args.group,groups,"month"),mode:pick(args.mode,["overview","report","controls","sources"],"overview"),report:pick(args.report,templates,templates[0])};
   return {proposal,requiresUserConfirmation:true};
  }
  return {error:"Unknown tool"};
 };
 const history=Array.isArray(input.history)?input.history.slice(-10).flatMap(h=>{const x=obj(h);return ["user","assistant"].includes(String(x.role))?[{role:String(x.role),content:str(x.content,1500)}]:[];}):[];
 const messages:Message[]=[{role:"system",content:"You are the "+agent+" in SC-Analytics Finance Intelligence. Respond in the user's language. All records and controls are synthetic; use tools for every numerical assertion, never invent causes, distinguish hypotheses from results, use percentage points for margin changes. Current dashboard scope: "+JSON.stringify(base)+". Use tools to inspect or compare multiple periods and propose a view only when useful. Only propose UI changes; never claim an approval, external action, live ERP access, real scheduling or document publication. Ask clarification when necessary. Keep answers concise, CFO-friendly, with numeric evidence and limitations. Do not request confidential data."},...history,{role:"user",content:question}];
 try{
  for(let i=0;i<5;i++){
   const res=await fetch("https://ai-gateway.vercel.sh/v1/chat/completions",{method:"POST",headers:{authorization:"Bearer "+token,"content-type":"application/json"},body:JSON.stringify({model,messages,tools,tool_choice:i===4?"none":"auto",max_completion_tokens:1600}),signal:AbortSignal.timeout(11000)});
   if(!res.ok)return Response.json({error:"AI provider unavailable or budget exceeded. No changes were applied."},{status:502});
   const result=await res.json(),msg=result.choices?.[0]?.message as Message|undefined;
   if(!msg)throw new Error("Missing model response");
   if(!msg.tool_calls?.length)return Response.json({answer:msg.content||"No response was generated.",trace,proposal,model},{headers:{"Cache-Control":"no-store"}});
   if(i===4||msg.tool_calls.length>4)break;
   messages.push({role:"assistant",content:msg.content??null,tool_calls:msg.tool_calls});
   for(const call of msg.tool_calls){
    let output:unknown;
    try{output=execute(call.function.name,JSON.parse(call.function.arguments));trace.push(call.function.name);}catch{output={error:"Invalid tool arguments."};}
    messages.push({role:"tool",tool_call_id:call.id,content:JSON.stringify(output)});
   }
  }
  return Response.json({error:"Agent reached its analysis limit. Try a narrower request."},{status:422});
 }catch{return Response.json({error:"Live agent request failed or timed out. No changes were applied."},{status:502});}
}
