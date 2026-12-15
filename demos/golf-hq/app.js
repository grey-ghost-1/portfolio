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
const stop = new Set("a an and are as at be by for from in is of on or that the to with you your".split(" "));
function tokens(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(token => token.length >= 2 && !stop.has(token))
    .map(token => {
      const suffix = ["ing", "ed", "s"].find(end => token.length > end.length + 3 && token.endsWith(end));
      return suffix ? token.slice(0, -suffix.length) : token;
    });
}

function searchable(job) {
  return [job.title, job.company, job.category_label, job.description].join(" ");
}

function rank(query, jobs, index) {
  const terms = [...new Set(tokens(query))];
  if (!terms.length) return new Map(jobs.map((_, position) => [position, 0]));
  if (!index) return new Map(jobs.flatMap((job, position) => {
    const haystack = new Set(tokens(searchable(job)));
    return terms.every(term => haystack.has(term)) ? [[position, terms.length]] : [];
  }));
  const scores = new Map();
  for (const term of terms) {
    if (!Object.hasOwn(index, term)) return new Map();
    for (const [position, score] of index[term] || []) {
      const result = scores.get(position) || [0, 0];
      scores.set(position, [result[0] + score, result[1] + 1]);
    }
  }
  return new Map([...scores].filter(([, result]) => result[1] === terms.length)
    .map(([position, result]) => [position, result[0]]));
}


const jobs=[['Video editor','Elm Tee','Video production','$28 / hour'],['Junior coach','Wind Links','Youth coaching',''],['Event producer','Elm Tee','Tournament video',''],['Course coordinator','Pine Vale','Operations','$25 / hour']].map(([title,company,description,pay])=>({title,company,description,pay}))
const query=document.querySelector('#query'),paid=document.querySelector('#pay')
function draw(){
 const matches=[...rank(query.value,jobs).keys()].map(i=>jobs[i]).filter(j=>!paid.checked||j.pay)
 statusLine(matches.length+' of 4 sample jobs')
 list(matches.map(j=>[j.company,j.title,j.pay||'Pay unspecified']))
}
query.oninput=paid.onchange=draw;draw()
