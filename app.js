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
const projects=[
  {
    "title": "E.V.",
    "desc": "Explore a two-view assistant with a fictional team, a work queue and a local briefing.",
    "id": "ev-assistant",
    "area": "Workspace assistant"
  },
  {
    "title": "Golf HQ",
    "desc": "Search a sample board by role, employer or skill. Narrow the results to positions with published pay.",
    "id": "golf-hq",
    "area": "Career search"
  },
  {
    "title": "Sports Pro",
    "desc": "See how incomplete event data changes a research report. Switch the status of the last observation.",
    "id": "sports-pro",
    "area": "Model evaluation"
  },
  {
    "title": "Stock HQ",
    "desc": "Explore how a missing cash statement and a one-per-sector rule affect a fictional research screen.",
    "id": "stock-hq",
    "area": "Evidence checks"
  },
  {
    "title": "iOcean",
    "desc": "Explore four sample coordinates per ocean and inspect the dominant frequency of a generated tone.",
    "id": "iocean",
    "area": "Ocean atlas"
  },
  {
    "title": "JDub Studios",
    "desc": "Browse early creative directions for an independent game studio. These sketches describe design questions before a playable build.",
    "id": "jdub-studios",
    "area": "Game development"
  }
]
function draw(){
 const visible=projects.filter((x,i)=>!pick.selectedIndex||[1,1,2,2,2,3][i]===pick.selectedIndex)
 statusLine(visible.length+' selected projects')
 out.replaceChildren()
 for(const x of visible){
 const a=document.createElement('a')
 a.className='project'
 a.href='demos/'+x.id+'/index.html'
 a.innerHTML='<small>'+x.area+'</small><h2>'+x.title+' ↗</h2><p>'+x.desc+'</p>'
 out.append(a)
 }
}
pick.onchange=draw;draw()
