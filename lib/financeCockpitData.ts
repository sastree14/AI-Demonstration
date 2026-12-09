import {records,type Entity} from "@/lib/demo";
export type Region=Exclude<Entity,"all">;
export const markets:Record<Region,string[]>={gulf:["United Arab Emirates","Saudi Arabia","Qatar","Oman","Kuwait","Bahrain"],europe:["Germany","Spain","France","United Kingdom","Italy","Netherlands","Poland"],asia:["India","Singapore","Malaysia","Thailand","Indonesia","Vietnam","Japan"]};
export const divisions=["Core products","Growth products","Services"];
export const sources=Array.from(new Set(records.map(r=>r.source)));
export const currencies={USD:1,EUR:.92,AED:3.6725};
export type Currency=keyof typeof currencies;
export type Row={id:string;month:string;region:Region;country:string;division:string;source:string;revenue:number;budget:number;cost:number;opex:number;cash:number};
export const rows:Row[]=records.flatMap((r,recordIndex)=>{
 const slices=markets[r.entity].flatMap((country,i)=>divisions.map((division,j)=>({country,division,i,j})));
 const measures=["revenue","budget","cost","opex","cash"] as const;
 const weights=measures.map((_,m)=>slices.map(({i,j})=>(markets[r.entity].length-i)*[.52,.29,.19][j]*(1+.18*Math.sin((i+1)*1.7+(j+1)*2.3+m*.9+recordIndex*.37)+.06*Math.cos(i*j+m+recordIndex*.21))));
 const sums=weights.map(w=>w.reduce((a,b)=>a+b,0));
 return slices.map(({country,division,i,j},n)=>{
  const v=Object.fromEntries(measures.map((k,m)=>[k,r[k]*weights[m][n]/sums[m]])) as Pick<Row,typeof measures[number]>;
  return {id:r.id+"-"+i+"-"+j,month:r.month,region:r.entity,country,division,source:r.source,...v};
 });
});
export function totals(data:Row[],last:string|undefined){
 const t=data.reduce((a,r)=>({revenue:a.revenue+r.revenue,budget:a.budget+r.budget,cost:a.cost+r.cost,opex:a.opex+r.opex,cash:a.cash+(r.month===last?r.cash:0)}),{revenue:0,budget:0,cost:0,opex:0,cash:0});
 const gross=t.revenue-t.cost,ebitda=gross-t.opex,variance=t.revenue-t.budget;
 return {...t,gross,ebitda,variance,margin:t.revenue?ebitda/t.revenue*100:0,grossMargin:t.revenue?gross/t.revenue*100:0,variancePct:t.budget?variance/t.budget*100:0,costRatio:t.revenue?t.cost/t.revenue*100:0,opexRatio:t.revenue?t.opex/t.revenue*100:0,totalCosts:t.cost+t.opex};
}
export type Metric=keyof ReturnType<typeof totals>;
export const labels:Record<Metric,string>={revenue:"Revenue",budget:"Budget",cost:"Cost of sales",opex:"Operating expenses",cash:"Cash snapshot",gross:"Gross profit",ebitda:"EBITDA",variance:"Budget variance",margin:"EBITDA margin",grossMargin:"Gross margin",variancePct:"Budget variance %",costRatio:"Cost ratio",opexRatio:"Opex ratio",totalCosts:"Total costs"};
