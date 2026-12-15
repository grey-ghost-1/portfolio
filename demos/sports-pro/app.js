'use strict'
const pick=document.querySelector('#pick')
const out=document.querySelector('#out')
function statusLine(text){document.querySelector('#status').textContent=text}
function list(rows){
 out.replaceChildren()
 if(!rows.length)out.textContent='No results to display.'
 for(const row of rows){
 const div=document.createElement('div')
 div.className='row'
 row.forEach((text,i)=>{
 const tag=document.createElement(['small','strong','span'][i])
 tag.textContent=text
 div.append(tag)
 })
 out.append(div)
 }
}
  const num=n=>n===null||n===undefined||n===''||!Number.isFinite(Number(n))?null:Number(n);
  function dayStatus(day,run){
    const m=day?.overall;
    if(day&&day.coverage!=='no_ledger'&&day.coverage!=='missing'&&m){
      if(num(m.unresolved)>0)return {code:'partial',label:`PARTIAL · ${num(m.unresolved)} unresolved`};
      if(num(m.calls)>0)return {code:'graded',label:'GRADED'};
      if(day.coverage==='logged'||day.coverage==='logged_empty')return {code:'empty',label:'NO PICKS'};
    }
    const task=Object.values(run?.tasks||{}).filter(t=>t.mode==='nightly'&&t.registered===true&&t.at).sort((a,b)=>String(a.at).localeCompare(String(b.at)))[0];
    if(task&&!(run?.steps?.nightly?.success===true))return {code:'grading',label:`GRADING ${clock(task.at)}`};
    return {code:'missing',label:day?.coverage==='no_ledger'?'MISSING · no ledger':'MISSING · no report'};
  }
  function clock(iso){const d=new Date(iso);if(!Number.isFinite(+d))return '';return new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'}).format(d)+' ET'}

function draw(){
 const i=pick.selectedIndex
 const result=dayStatus(i===2?null:{coverage:'logged',overall:{calls:3,unresolved:i===0?1:0}})
 statusLine(result.label)
 list(i===2?[]:[['Event 01','Above estimate','Final'],['Event 02','Below estimate','Final'],['Event 03',i?'Above estimate':'Awaiting evidence',i?'Final':'Pending']])
}
pick.onchange=draw;draw()
