import {stats} from './core-921.js';
import {legacyOriginRewardId} from './storage-921.js';
function parseCampaigns(items){
 if(items===undefined)return [];
 if(!Array.isArray(items)||items.length>20)throw Error('Nieprawidłowe odkrycia.');
 const ids=new Set();
 const str=(value,limit)=>{
  if(typeof value!=='string'||value.length>limit)throw Error('Nieprawidłowy opis odkrycia.');
  return value;
 };
 return items.map(item=>{
  if(!item||typeof item.id!=='string'||!/^[a-z0-9_-]{3,80}$/.test(item.id)||ids.has(item.id)){
   throw Error('Nieprawidłowy identyfikator odkrycia.');
  }
  ids.add(item.id);
  const name=str(item.name,100),description=str(item.description,1500),status=str(item.status,30),note=str(item.note||'',500);
  if(!name.trim()||!['active','completed','paused'].includes(status))throw Error('Nieprawidłowy status.');
  if(!Array.isArray(item.steps)||item.steps.length>20)throw Error('Nieprawidłowe etapy.');
  return {id:item.id,name,description,status,note,steps:item.steps.map(step=>({name:str(step.name,150),done:step.done===true}))};
 });
}
function mergeWorld(d,item,campaign,time){let k=campaign?'campaigns':'beasts',list=d[k]||(d[k]=[]),old=list.find(x=>x.id===item.id),history=[...(old?.history||[]),{time,note:item.note,status:item.status}];let updated={...old,...item,history};if(!campaign&&old){for(let k of ['abilities','weaknesses'])if(!item[k])updated[k]=old[k]||'';}if(old)list[list.indexOf(old)]=updated;else list.push(updated)}
function parseReport(raw,data){if(raw.length>100000)throw Error('Raport jest za duży.');let r=JSON.parse(raw);if(!r||r.schema!=='pathfinder-report-v1'||typeof r.id!=='string'||! /^[a-zA-Z0-9_-]{8,100}$/.test(r.id)||typeof r.story!=='string'||r.story.length>8000||!Array.isArray(r.activities)||r.activities.length>30)throw Error('Nieprawidłowy format raportu.');if((legacyOriginRewardId(r.id)&&data.origins?.reward!==null&&data.origins?.reward!==undefined)||(data.reports||[]).some(x=>x.id===r.id)||data.log.some(x=>x.id.startsWith('report:'+r.id+':')))throw Error('Ten raport został już zapisany.');return {id:r.id,story:r.story,campaigns:parseCampaigns(r.campaigns),activities:r.activities.map(a=>{if(!a||typeof a.name!=='string'||!a.name.trim()||a.name.length>120||!Number.isInteger(a.xp)||a.xp<1||a.xp>1000||!Array.isArray(a.stats)||!a.stats.length||a.stats.some(x=>!stats.includes(x)))throw Error('Nieprawidłowa aktywność lub atrybut.');return {name:a.name,xp:a.xp,indices:[...new Set(a.stats.map(x=>stats.indexOf(x)))]}})}}

export { parseReport, mergeWorld };
