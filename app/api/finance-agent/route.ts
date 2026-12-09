import {timingSafeEqual} from "node:crypto";
import {rows,totals,markets,divisions,sources,labels,currencies,type Metric} from "@/lib/financeCockpitData";
import {reportingPeriods,months as availableMonths} from "@/lib/reportingPeriods";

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
type Scope={period:string;from?:string;to?:string;entity:string;countries:string[];division:string;source:string;currency:keyof typeof currencies};
type Message={role:string;content?:string|null;tool_calls?:{id:string;type:string;function:{name:string;arguments:string}}[];tool_call_id?:string};
const obj=(x:unknown):Obj=>x&&typeof x==="object"&&!Array.isArray(x)?x as Obj:{};
const pick=(x:unknown,allowed:readonly string[],fallback:string)=>typeof x==="string"&&allowed.includes(x)?x:fallback;
const list=(x:unknown,allowed:readonly string[],max=20)=>Array.isArray(x)?[...new Set(x.filter((v):v is string=>typeof v==="string"&&allowed.includes(v)))].slice(0,max):[];
const str=(x:unknown,max:number)=>typeof x==="string"?x.slice(0,max):"";
const enumProp=(values:readonly string[])=>({type:"string",enum:values});
const scopeProps={period:enumProp(periods),from:enumProp(availableMonths),to:enumProp(availableMonths),entity:enumProp(regions),countries:{type:"array",items:enumProp(countryNames),maxItems:20},division:enumProp(["all",...divisions]),source:enumProp(["all",...sources]),currency:enumProp(Object.keys(currencies))};
function scopeOf(a:Obj,base:Scope):Scope {
 const entity=pick(a.entity,regions,base.entity);
 const countries=a.countries===undefined?(entity===base.entity?base.countries:[]):list(a.countries,countryNames);
 const period=pick(a.period,periods,base.period);
 const from=pick(a.from,availableMonths,a.period===undefined?base.from||"":"");
 const to=pick(a.to,availableMonths,a.period===undefined?base.to||"":"");
 const custom=from&&to&&availableMonths.indexOf(from)<=availableMonths.indexOf(to);
 return {period,...(custom?{from,to}:{}),entity,countries:countries.slice().sort(),division:pick(a.division,["all",...divisions],base.division),source:pick(a.source,["all",...sources],base.source),currency:pick(a.currency,Object.keys(currencies),base.currency) as Scope["currency"]};
}
function select(s:Scope){
 const months=s.from&&s.to?availableMonths.slice(availableMonths.indexOf(s.from),availableMonths.indexOf(s.to)+1):reportingPeriods.find(p=>p.id===s.period)!.months;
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
const metricProp={type:"array",items:enumProp(metricNames),minItems:1,maxItems:6};
const reportSections=["cover","contents","summary","table","charts","analysis","controls","appendix"];
const tools=[
 tool("financial_snapshot","Calculate verified financial metrics from the synthetic ledger. Optional grouping returns every group. Cash is a closing snapshot; ratios are percent.",{...scopeProps,metrics:metricProp,group:enumProp(groups)},["metrics"]),
 tool("compare_periods","Compare two reporting periods in the same scope using exact ledger calculations.",{...scopeProps,period:enumProp(periods),comparisonPeriod:enumProp(periods),metrics:metricProp},["period","comparisonPeriod","metrics"]),
 tool("simulate_scenario","Calculate hypothetical revenue, direct costs and operating expense changes; never changes the ledger.",{...scopeProps,revenueChange:{type:"number",minimum:-100,maximum:100},costChange:{type:"number",minimum:-100,maximum:100},opexChange:{type:"number",minimum:-100,maximum:100}},[]),
 tool("inspect_controls","Read the demo reconciliation and source status; no real approvals or integrations.",{}),
 tool("propose_view","Propose a dashboard or report configuration for user confirmation. Never applies, approves or distributes a report.",{...scopeProps,metrics:metricProp,group:enumProp(groups),mode:enumProp(["overview","report","controls","sources"]),report:enumProp(templates)},["mode"]),
 tool("draft_report","Create or revise the report draft using verified financial_snapshot or compare_periods evidence first. The document is rendered by the local reporting engine. Use the existing report context for revisions.",{...scopeProps,title:{type:"string",maxLength:100},subtitle:{type:"string",maxLength:150},metrics:metricProp,chartMetrics:metricProp,group:enumProp(groups),sections:{type:"array",items:enumProp(reportSections)},commentary:{type:"string",maxLength:2200}},["title","metrics","chartMetrics","sections","commentary"])
];
export async function POST(req:Request){
 const secret=process.env.FINANCE_DEMO_ACCESS_CODE;
 const token=process.env.VERCEL_OIDC_TOKEN||(!process.env.VERCEL?process.env.AI_GATEWAY_API_KEY:undefined);
 const model="openai/gpt-5.4-mini"; // fixed, cost-controlled model; no client override
 if(!secret||secret.length<16||!token||process.env.FINANCE_DEMO_LIVE_ENABLED!=="true")return Response.json({error:"Live AI is not configured on this preview."},{status:503});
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
 const ui=obj(input.ui), currentReport=obj(ui.report);
 const uiContext={mode:pick(ui.mode,["overview","report","controls","sources"],"overview"),metrics:list(ui.metrics,metricNames,4),group:pick(ui.group,groups,"month"),chartStyle:pick(ui.chartStyle,["trend","bars","columns"],"trend"),focusedMetric:pick(ui.focusedMetric,metricNames,"revenue"),report:{title:str(currentReport.title,100),notes:str(currentReport.notes,2200),metrics:list(currentReport.metrics,metricNames,6),chartMetrics:list(currentReport.chartMetrics,metricNames,6),dimension:pick(currentReport.dimension,groups,"month"),sections:list(currentReport.sections,reportSections,8)}};
 const evidence=new Map<string,Set<string>>();
 const scopeKey=(s:Scope)=>JSON.stringify(s);
 const markEvidence=(s:Scope,ms:string[])=>{const key=scopeKey(s);const seen=evidence.get(key)||new Set<string>();ms.forEach(m=>seen.add(m));evidence.set(key,seen);};
 let proposal:Obj|null=null;
 const execute=(name:string,raw:unknown)=>{
  const args=obj(raw),s=scopeOf(args,base),{data,last}=select(s),metrics=list(args.metrics,metricNames,8);
  const ms=metrics.length?metrics:["revenue","ebitda","margin"];
  if(name==="financial_snapshot"){
   if(data.length)markEvidence(s,ms);
   const group=pick(args.group,groups,"");
   const breakdown=group?Array.from(new Set(data.map(r=>r[group as typeof groups[number]]))).map(key=>({key,metrics:values(data.filter(r=>r[group as typeof groups[number]]===key),group==="month"?key:last,s,ms)})):undefined;
   return {scope:s,records:data.length,metrics:values(data,last,s,ms),breakdown};
  }
  if(name==="compare_periods"){
   if(typeof args.comparisonPeriod!=="string"||!periods.includes(args.comparisonPeriod))return {error:"Choose an available comparison period."};
   const prior={...s,period:args.comparisonPeriod,from:undefined,to:undefined},p=select(prior),cur=values(data,last,s,ms),prev=values(p.data,p.last,prior,ms);
   if(cur)markEvidence(s,ms);if(prev)markEvidence(prior,ms);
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
  if(name==="draft_report"){
   const draftCharts=list(args.chartMetrics,metricNames,4);
   const seen=evidence.get(scopeKey(s));
   if(!seen||![...ms,...draftCharts].every(m=>seen.has(m)))return {error:"Read financial evidence for the exact report scope and all selected metrics and charts before drafting."};
   if(!data.length)return {error:"No matching financial records."};
   const sections=list(args.sections,reportSections,8),chartMetrics=list(args.chartMetrics,metricNames,4);
   proposal={...s,metrics:ms.slice(0,4),group:pick(args.group,groups,uiContext.group),mode:"report",report:"Executive financial report",draft:{title:str(args.title,100),subtitle:str(args.subtitle,150),metrics:ms,chartMetrics,sections,commentary:str(args.commentary,2200)}};
   return {proposal,requiresUserConfirmation:true,note:"The PDF is generated locally from the selected dataset; narrative is a draft."};
  }
  if(name==="propose_view"){
   proposal={...s,metrics:ms.slice(0,4),group:pick(args.group,groups,"month"),mode:pick(args.mode,["overview","report","controls","sources"],"overview"),report:pick(args.report,templates,templates[0])};
   return {proposal,requiresUserConfirmation:true};
  }
  return {error:"Unknown tool"};
 };
 const history=Array.isArray(input.history)?input.history.slice(-6).flatMap(h=>{const x=obj(h);return ["user","assistant"].includes(String(x.role))?[{role:String(x.role),content:str(x.content,1000)}]:[];}):[];
 const messages:Message[]=[{role:"system",content:"You are the "+agent+" in SC-Analytics Finance Intelligence. Respond in the user's language. All records and controls are synthetic; use tools for every numerical assertion, never invent causes, distinguish hypotheses from results, use percentage points for margin changes. Current selected scope: "+JSON.stringify(base)+". For custom date ranges use both from and to; for a different named period omit from and to. Visible UI context: "+JSON.stringify(uiContext)+". For questions about the current chart, use its focused metric and grouping. For report creation or edits, call financial_snapshot first (or compare_periods for comparisons), then draft_report with the requested layout, concise evidence-linked narrative and selected metrics. Keep existing report selections on revisions unless the user asks otherwise. Use tools to inspect or compare multiple periods and propose a view only when useful. Only propose UI changes; never claim an approval, external action, live ERP access, real scheduling or document publication. Ask clarification when necessary. Keep answers concise, CFO-friendly, with numeric evidence and limitations. Do not request confidential data."},...history,{role:"user",content:question}];
 const encoder=new TextEncoder();
 const stream=new ReadableStream<Uint8Array>({async start(controller){
  const emit=(event:Obj)=>{if(!req.signal.aborted)controller.enqueue(encoder.encode(JSON.stringify(event)+"\n"));};
  const fail=(error:string)=>emit({type:"error",error});
  let inputTokens=0,outputTokens=0,calls=0;
  try{
   emit({type:"phase",label:"Request received · scope validated",status:"done"});
   for(let i=0;i<4;i++){
    if(req.signal.aborted)return;
    const body=JSON.stringify({model,messages,tools,tool_choice:i===3?"none":"auto",max_completion_tokens:1100,reasoning_effort:"low"});
    // Bound serialized input on every call, including tool results, to limit runaway cost.
    if(Buffer.byteLength(body,"utf8")>48000){fail("Analysis context limit reached. Try a narrower scope.");return;}
    emit({type:"phase",label:i===0?"Plan the analysis":"Review evidence and prepare response",status:"running"});
    const res=await fetch("https://ai-gateway.vercel.sh/v1/chat/completions",{method:"POST",headers:{authorization:"Bearer "+token,"content-type":"application/json","ai-reporting-tags":"awais-reporting-demo"},body,signal:AbortSignal.any([req.signal,AbortSignal.timeout(14000)])});
    calls++;
    if(!res.ok){fail(res.status===402?"Demo AI budget reached. Guided reporting remains available.":"AI provider unavailable. No changes were applied.");return;}
    const result=await res.json(),msg=result.choices?.[0]?.message as Message|undefined;
    inputTokens+=Number(result.usage?.prompt_tokens)||0;outputTokens+=Number(result.usage?.completion_tokens)||0;
    emit({type:"phase",label:i===0?"Plan the analysis":"Review evidence and prepare response",status:"done"});
    if(!msg)throw new Error("Missing model response");
    if(!msg.tool_calls?.length){emit({type:"result",answer:msg.content||"No response was generated.",trace,proposal,model,usage:{calls,inputTokens,outputTokens,estimatedUsd:(inputTokens*.75+outputTokens*4.5)/1000000}});return;}
    if(i===3||msg.tool_calls.length>3)break;
    messages.push({role:"assistant",content:msg.content??null,tool_calls:msg.tool_calls});
    for(const call of msg.tool_calls){
     const label=({financial_snapshot:"Calculate financial metrics",compare_periods:"Compare periods",simulate_scenario:"Calculate scenario",inspect_controls:"Check reconciliation",propose_view:"Prepare dashboard changes",draft_report:"Draft report and selected charts"} as Record<string,string>)[call.function.name]||"Validate tool request";
     emit({type:"phase",label,status:"running"});
     let output:unknown;
     try{output=execute(call.function.name,JSON.parse(call.function.arguments));trace.push(call.function.name);}catch{output={error:"Invalid tool arguments."};}
     const error=obj(output).error;
     emit({type:"phase",label,status:error?"error":"done"});
     messages.push({role:"tool",tool_call_id:call.id,content:JSON.stringify(output)});
    }
   }
   fail("Agent reached its analysis limit. Try a narrower request.");
  }catch{if(!req.signal.aborted)fail("Live agent request failed or timed out. No changes were applied.");}
  finally{try{controller.close();}catch{}}
 }});
 return new Response(stream,{headers:{"Content-Type":"application/x-ndjson; charset=utf-8","Cache-Control":"no-store","X-Accel-Buffering":"no"}});
}
