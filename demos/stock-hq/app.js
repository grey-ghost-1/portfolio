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
const rows=[['Orchid','Media',91],['Vale','Media',87],['Pine','Media',78],['Elm','Tools',80]]
function draw(){
 const sectors=new Set();let n=0
 list(rows.map(([name,sector,score])=>{
 const ok=name!=='Elm'||pick.selectedIndex===1
 const show=ok&&!sectors.has(sector)
 if(ok){n++;sectors.add(sector)}
 return [sector,name+' · '+score,!ok?'Missing evidence':show?'Featured':'Sector already shown']
 }))
 statusLine(n+' qualify · '+sectors.size+' featured')
}
pick.onchange=draw;draw()
