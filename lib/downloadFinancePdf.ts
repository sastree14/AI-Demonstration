import {filterRows,summarize,series,monthLabel,labels,format,type Draft,type LedgerRow} from "./reportingLedger";

export async function downloadFinancePdf(draft:Draft,data:LedgerRow[],currency:string){
 const {jsPDF}=await import("jspdf");
 const pdf=new jsPDF({orientation:"portrait",unit:"mm",format:"a4",compress:true});
 const selected=filterRows(data,draft.scope),t=summarize(selected),L=19,R=191,W=172;
 let y=25;
 const clean=(s:string)=>s.replace(/\*\*([^*]+)\*\*/g,"$1").replace(/^#{1,6}\s+/gm,"").replace(/\x60/g,"").replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\u202f|\u00a0/g," ");
 const header=()=>{pdf.setFont("helvetica","bold");pdf.setFontSize(8);pdf.setTextColor(54,85,118);pdf.text("SC-ANALYTICS  /  FINANCE INTELLIGENCE",L,12);pdf.setDrawColor(53,91,132);pdf.setLineWidth(.5);pdf.line(L,16,R,16);y=25;};
 const next=()=>{pdf.addPage();header()};
 const room=(height:number)=>{if(y+height>274)next()};
 function para(text:string,size=11,style:"normal"|"bold"|"italic"="normal"){pdf.setFont("times",style);pdf.setFontSize(size);pdf.setTextColor(35,47,63);const lines:string[]=pdf.splitTextToSize(clean(text),W);const h=size*.3528*1.35;for(const line of lines){room(h);pdf.setFont("times",style);pdf.setFontSize(size);pdf.setTextColor(35,47,63);pdf.text(line,L,y);y+=h;}y+=3;}
 function heading(text:string){room(15);y+=3;pdf.setFont("times","bold");pdf.setTextColor(28,57,90);pdf.setFontSize(15);const ls:string[]=pdf.splitTextToSize(clean(text),W);for(const l of ls){room(7);pdf.setFont("times","bold");pdf.setFontSize(15);pdf.setTextColor(28,57,90);pdf.text(l,L,y);y+=6.5;}pdf.setDrawColor(195,207,220);pdf.setLineWidth(.25);pdf.line(L,y-2,R,y-2);y+=4;}
 function row(label:string,value:string,index:number){pdf.setFont("helvetica","normal");pdf.setFontSize(9);const ls:string[]=pdf.splitTextToSize(clean(label),110);const h=Math.max(8,ls.length*4+4);room(h);if(index%2===0){pdf.setFillColor(243,246,250);pdf.rect(L,y-4,W,h,"F");}pdf.setFont("helvetica","normal");pdf.setFontSize(9);pdf.setTextColor(35,47,63);pdf.text(ls,L+3,y);pdf.setFont("helvetica","bold");pdf.text(clean(value),R-3,y,{align:"right"});y+=h;}
 header();pdf.setProperties({title:clean(draft.title),author:"SC-Analytics",subject:"AI-assisted financial report"});
 para(draft.title,27,"bold");if(draft.subtitle)para(draft.subtitle,13,"italic");
 para([monthLabel(draft.scope.from)+" - "+monthLabel(draft.scope.to),draft.scope.country==="all"?"All markets":draft.scope.country,draft.scope.division==="all"?"All business lines":draft.scope.division,currency].join(" | "),10);
 para("Management draft for review. Calculations are based on the selected ledger; the narrative is AI-assisted.",10,"italic");
 if(draft.metrics.length){heading("Financial indicators");draft.metrics.forEach((m,i)=>row(labels[m],format(t[m],m,currency),i));y+=3;}
 draft.sections.forEach((s,i)=>{heading(String(i+1).padStart(2,"0")+". "+s.title);for(const p of s.body.split(/\n\s*\n/)){para(p);}});
 draft.charts.forEach((c,i)=>{
  const v=series(selected,c);if(!v.length)return;
  room(92);heading("Figure "+(i+1)+". "+labels[c.metric]);
  const top=y+5,bottom=y+52,left=L+31,right=R-7;
  const nums=v.map(x=>x.value),lo=Math.min(...nums),hi=Math.max(...nums),trend=c.style==="trend"&&c.group==="month"&&v.length>1;
  const pad=Math.max((hi-lo)*.15,Math.abs(hi)*.015,.01),min=trend?lo-pad:Math.min(0,lo),max=trend?hi+pad:Math.max(0,hi),range=max-min||1;
  const Y=(n:number)=>bottom-(n-min)/range*(bottom-top),X=(j:number)=>left+(right-left)*j/Math.max(1,v.length-1);
  if(trend){for(let j=0;j<=4;j++){const val=min+range*j/4;pdf.setDrawColor(219,226,234);pdf.setLineWidth(.2);pdf.line(left,Y(val),right,Y(val));pdf.setFont("helvetica","normal");pdf.setFontSize(7);pdf.setTextColor(75,91,110);pdf.text(clean(format(val,c.metric,currency)),left-2,Y(val)+1,{align:"right"});}
   pdf.setDrawColor(47,93,145);pdf.setLineWidth(.8);for(let j=1;j<v.length;j++)pdf.line(X(j-1),Y(v[j-1].value),X(j),Y(v[j].value));pdf.setFillColor(47,93,145);for(let j=0;j<v.length;j++){pdf.circle(X(j),Y(v[j].value),.9,"F");if(j===0||j===v.length-1||j%Math.ceil(v.length/5)===0){pdf.setFontSize(7);pdf.setTextColor(75,91,110);pdf.text(clean(v[j].label),X(j),bottom+5,{align:"center"});}}y=bottom+10;
  }else{
   // Use a compact horizontal comparison and retain all exact values in the table.
   const show=v.slice(0,8),zero=left+(0-min)/range*(right-left);
   const Xbar=(n:number)=>left+(n-min)/range*(right-left);
   for(let j=0;j<show.length;j++){const item=show[j],yy=y+j*7;pdf.setFont("helvetica","normal");pdf.setFontSize(7);pdf.setTextColor(75,91,110);const l=clean(item.label);pdf.text(l.length>17?l.slice(0,16)+"…":l,left-2,yy+3,{align:"right"});pdf.setFillColor(231,237,244);pdf.rect(left,yy,right-left,4,"F");if(item.value<0)pdf.setFillColor(175,76,68);else pdf.setFillColor(47,93,145);pdf.rect(Math.min(zero,Xbar(item.value)),yy,Math.abs(zero-Xbar(item.value)),4,"F");}
   y+=show.length*7+4;if(v.length>8)para("Chart shows the first eight ranked groups. All groups are included below.",9,"italic");
  }
  v.forEach((p,j)=>row(p.label,format(p.value,c.metric,currency),j));y+=3;
 });
 room(15);para("Prepared with AI assistance. Review all conclusions and financial figures before circulation. Not an audited statement.",9,"italic");
 const pages=pdf.getNumberOfPages();for(let i=1;i<=pages;i++){pdf.setPage(i);pdf.setDrawColor(195,207,220);pdf.setLineWidth(.25);pdf.line(L,282,R,282);pdf.setFont("helvetica","normal");pdf.setFontSize(8);pdf.setTextColor(91,106,123);pdf.text("Management draft  |  SC-Analytics",L,287);pdf.text(i+" / "+pages,R,287,{align:"right"});}
 pdf.save((draft.title.replace(/[^a-zA-Z0-9 _-]/g,"").trim().replace(/\s+/g,"-").slice(0,75)||"finance-report")+".pdf");
}
