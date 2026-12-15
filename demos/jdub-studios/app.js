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
function draw(){
 const [theme,question,state]=[['Planning','Can players anticipate their next move?','Concept'],['Exploration','How can unfamiliar spaces feel readable?','Concept'],['Atmosphere','An idea reserved for a later study.','Paused']][pick.selectedIndex]
 statusLine(state+' · No playable release')
 list([[theme,question,pick.value]])
}
pick.onchange=draw;draw()
