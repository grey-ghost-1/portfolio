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
const currentPage = () => window.location.hash === '#/chat' ? 'chat' : 'work';
const tasks=[['Design','Confirm a sample layout','Needs review'],['Studio','Run a keyboard check','Ready'],['Research','Compare two examples','Ready']]
function draw(){
 if(currentPage()==='work'){
 list(tasks)
 statusLine(tasks.length+' open items')
 }else{
 out.innerHTML='<label>Question<select id="question"><option>What needs review?</option><option>What is ready?</option><option>What is missing?</option></select></label><div id="answer"></div>'
 const q=document.querySelector('#question')
 function respond(){
 const selected=tasks.filter(t=>t[2]===['Needs review','Ready','Missing'][q.selectedIndex])
 document.querySelector('#answer').textContent=selected.map(t=>t[0]+' — '+t[1]).join(' / ')||'No matching records. Try a different question.'
 statusLine('Offline answers · sample data')
 }
 q.onchange=respond;respond()
 }
}
window.onhashchange=draw;draw()
