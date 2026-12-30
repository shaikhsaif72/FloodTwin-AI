'use strict';
let selected='B';let findings={};
const $=id=>document.getElementById(id);
function label(sev){return {high:'High',med:'Moderate',low:'Low'}[sev]}
function vol(x){return x.toFixed(1)+' m³'}
function key(){return [selected,$('rain').value,$('cap').value,$('tide').value].join('/')}
function render(){
 for(const id of ['rain','cap','tide']){const e=$(id); e.value=scenario.valid(e.value,+e.max,+e.defaultValue)}
 const rain=+$('rain').value,cap=+$('cap').value/100,outlet=+$('tide').value/100;
 $('rainV').textContent=rain+' mm';$('capV').textContent=Math.round(cap*100)+'%';$('tideV').textContent=Math.round(outlet*100)+'%';
 const rows=scenario.evaluate(rain,cap,outlet), c=rows.find(x=>x.id===selected);
 for(const el of document.querySelectorAll('.marker')){const item=rows.find(x=>x.id===el.dataset.seg);el.className='marker '+item.sev;el.setAttribute('aria-pressed',String(item.id===selected))}
 $('selTitle').textContent='Cell '+c.id+' · '+c.name;
 $('now').textContent=vol(c.now);$('rest').textContent=vol(c.rest);$('nowSev').textContent=label(c.sev)+' stress';$('nowSev').className='severity '+c.sev;$('restSev').textContent=label(c.restSev)+' stress';$('restSev').className='severity '+c.restSev;
 $('initial').textContent=vol(c.initial);$('delta').textContent=vol(c.delta);
 $('target').textContent=' / Cell '+selected;
 $('bars').replaceChildren();
 const runoff=rain/1000*c.area*c.c, supply=c.initial+runoff;
 for(const [title,n] of [['Current ('+$('cap').value+'%)',c.now],['Restored (100%)',c.rest]]){
 const head=document.createElement('div'),track=document.createElement('div'),bar=document.createElement('div'),value=document.createElement('b');
 head.className='barlabel';head.textContent=title;value.textContent=vol(n);head.append(value);track.className='track';bar.style.width=(100*n/Math.max(1,supply))+'%';track.append(bar);$('bars').append(head,track)}
 $('math').textContent='Cell '+selected+' starts with '+vol(c.initial)+' and receives '+vol(runoff)+' of runoff. Outflow is '+vol(supply-c.now)+' at current capacity and '+vol(supply-c.rest)+' after restoration.';
 $('queue').replaceChildren();
 let rank=1;
 rows.forEach((x,i)=>{const tr=document.createElement('tr');if(x.id===selected)tr.className='selected';
 let cell=document.createElement('td'),button=document.createElement('button');button.className='seg';if(i===0||rows[i-1].sev!==x.sev||rows[i-1].delta!==x.delta||rows[i-1].now!==x.now)rank=i+1;button.textContent=rank+'. '+x.id+' · '+x.name;button.addEventListener('click',()=>select(x.id));cell.append(button);tr.append(cell);
 for(const sev of [x.sev,x.restSev]){let td=document.createElement('td');td.textContent=label(sev);td.className='severity '+sev;tr.append(td)}
 for(const n of [x.now,x.delta]){let td=document.createElement('td');td.className='num';td.textContent=n.toFixed(1);tr.append(td)}
 let td=document.createElement('td');const peers=rows.filter(y=>y.sev===x.sev);
 const rationale=peers.length===1?label(x.sev)+' stress. ':peers.some(y=>y.delta===x.delta&&x.id!==y.id)?(peers.some(y=>y.delta===x.delta&&y.now!==x.now)?'Equal reduction. Compare current storage. ':'Equal results share priority. '):x.delta===peers[0].delta?'Largest reduction in this stress group. ':'Another cell at this stress level has a larger reduction. ';
 td.textContent=rationale+(x.sev==='low'?'Low stress, monitor only.':x.restSev==='high'?'Stress stays high. Review outlet and capacity limits.':!x.delta?'Restoring capacity has no effect here.':x.sev==='med'?'Monitor for ponding.':'Check inlet conditions before assigning work.');tr.append(td);
 ['Current stress','Restored stress','Current (m³)','Reduction (m³)'].forEach((t,j)=>tr.children[j+1].dataset.label=t);
 $('queue').append(tr)});
 $('parameters').textContent='Contributing area: '+c.area.toLocaleString()+' m²; runoff coefficient: '+c.c+'; initial storage: '+c.initial+' m³; nominal capacity: '+c.nominal+' m³/h; storage threshold: '+c.threshold+' m³.';
 $('findingMsg').textContent=findings[key()]?'Mock finding for cell '+c.id+': '+findings[key()]+' (not saved externally).':'';
}
function select(id){selected=id;$('finding').value=findings[key()]||'';render()}
for(const el of document.querySelectorAll('input[type=range]'))el.addEventListener('input',()=>select(selected));
for(const el of document.querySelectorAll('.marker'))el.addEventListener('click',()=>select(el.dataset.seg));
$('reset').addEventListener('click',()=>{$('rain').value=70;$('cap').value=40;$('tide').value=75;findings={};select('B')});
$('saveFinding').addEventListener('click',()=>{if(!$('finding').value){$('findingMsg').textContent='Choose a mock finding first.';return}findings[key()]=$('finding').value;render()});
render();
