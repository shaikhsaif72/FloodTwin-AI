(function(root){'use strict';
const cells=[
 {id:'A',name:'Junction vicinity',area:4000,c:0.8,initial:20,nominal:140,threshold:100},
 {id:'B',name:'North approach',area:2800,c:0.75,initial:10,nominal:180,threshold:100},
 {id:'C',name:'South approach',area:1800,c:0.65,initial:0,nominal:120,threshold:80}
];
function severity(r){return r>=1?'high':r>=0.5?'med':'low'}
function calc(c,rain,cap,outlet){let runoff=rain/1000*c.area*c.c;let discharge=c.nominal*cap*outlet;return +Math.max(0,c.initial+runoff-discharge).toFixed(8)}
function valid(x,max,fallback){return (typeof x==='number'||typeof x==='string')&&String(x).trim()!==''&&Number.isFinite(+x)?Math.min(max,Math.max(0,+x)):fallback}
function evaluate(rain,cap,outlet){
 rain=valid(rain,150,70);cap=valid(cap,1,.4);outlet=valid(outlet,1,.75);
 return cells.map(cell=>{let now=calc(cell,rain,cap,outlet),rest=calc(cell,rain,1,outlet);return {...cell,now,rest,delta:+(now-rest).toFixed(8),sev:severity(now/cell.threshold),restSev:severity(rest/cell.threshold)}}).sort((a,b)=>({high:3,med:2,low:1}[b.sev]-{high:3,med:2,low:1}[a.sev])||b.delta-a.delta||b.now-a.now)
}
const api={valid,cells,calc,evaluate,severity}; if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.scenario=api
})(typeof globalThis==='object'?globalThis:this);
