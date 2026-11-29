import {makeKaelQuests,appendKaelQuests} from './kael-contracts.js';
import {validCampaign} from './oracle-921.js';

// Three proposals per Kael receipt and one campaign per Oracle receipt.
const limit=80000;
const kaelId=/^kael-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}-[0-2]$/i;
const oracleId=/^oracle-[0-9a-f-]{36}$/i;
const text=(value,max)=>typeof value==='string'&&value.length<=max&&!!value.trim();

export function normalizeGuildOffers(data){
  data.guildOffers??={pending:[],accepted:[]};
  const {pending,accepted}=data.guildOffers;
  if(!Array.isArray(pending)||!Array.isArray(accepted)||pending.length+accepted.length>limit)throw Error('guild offers');
  const ids=new Set();
  for(const id of accepted){
    if(typeof id!=='string'||(!kaelId.test(id)&&!oracleId.test(id))||ids.has(id))throw Error('guild offer id');
    ids.add(id);
  }
  for(const offer of pending){
    if(!offer||typeof offer.id!=='string'||ids.has(offer.id))throw Error('guild offer');
    ids.add(offer.id);
    if(offer.issuer==='kael'){
      const q=offer.quest;
      if(!kaelId.test(offer.id)||!q||q.id!==offer.id||q.type!=='contract'||q.deadline!==null||
         !text(q.name,430)||!text(q.story,100)||!text(q.stepDay,100)||
         !Number.isInteger(q.stat)||q.stat<0||q.stat>=12||!Number.isInteger(q.xp)||q.xp<5||q.xp>30||q.xp%5||
         !Array.isArray(q.extra)||q.extra.length||!Array.isArray(q.steps)||q.steps.length!==1||
         !text(q.steps[0]?.name,300)||q.steps[0].done!==false)throw Error('Kael guild offer');
    }else if(offer.issuer!=='oracle'||!oracleId.test(offer.id)||!offer.campaign||!validCampaign(offer.campaign)){
      throw Error('Oracle guild offer');
    }
  }
  return data.guildOffers;
}

function existingIds(data){
  const {pending,accepted}=data.guildOffers;
  return new Set([...accepted,...pending.map(o=>o.id),...data.quests.map(q=>q.id),
    ...data.log.map(l=>l.id),...(data.campaigns||[]).map(c=>c.id),
    ...(data.economy?.campaignAwards||[]).map(c=>c.id),...(data.economy?.legacyCampaignIds||[])]);
}

export function postKaelOffers(data,visit,chosen,minutes,day){
  const quests=makeKaelQuests(visit,chosen,minutes,day);
  if(!data.economy.visits.some(receipt=>receipt.id===visit))return false;
  const {pending,accepted}=data.guildOffers;
  const taken=existingIds(data);
  if(pending.length+accepted.length+quests.length>limit||quests.some(q=>taken.has(q.id)))return false;
  pending.push(...quests.map(quest=>({id:quest.id,issuer:'kael',quest})));
  return true;
}

export function postOracleOffer(data,sessionId,index){
  const session=data.oracle.session;
  const campaign=session?.turns[index]?.campaign;
  if(session?.id!==sessionId||session.campaignSaved||!campaign||!validCampaign(campaign))return false;
  const {pending,accepted}=data.guildOffers;
  const id='oracle-'+sessionId;
  if(pending.length+accepted.length>=limit||existingIds(data).has(id))return false;
  pending.push({id,issuer:'oracle',campaign:structuredClone(campaign)});
  session.campaignSaved=true;
  return true;
}

export function acceptGuildOffer(data,id,time=Date.now()){
  const {pending,accepted}=data.guildOffers;
  const index=pending.findIndex(o=>o.id===id);
  if(index<0||accepted.includes(id))return false;
  const offer=pending[index];
  if(offer.issuer==='kael'){
    appendKaelQuests(data,[offer.quest]);
  }else{
    data.campaigns??=[];
    if(data.campaigns.some(c=>c.id===id)||data.economy.campaignAwards.some(c=>c.id===id)||
       data.economy.legacyCampaignIds.includes(id))return false;
    const c=offer.campaign;
    data.campaigns.push({id,name:c.name,description:c.description,status:'active',
      steps:c.steps.map(name=>({name,done:false})),
      history:[{time,note:'Kampania zaakceptowana na tablicy Gildii po konsultacji z Wyrocznią.',status:'active'}]});
  }
  accepted.push(id);
  pending.splice(index,1);
  return true;
}

const authoredVisit = 'f0210009-0000-4000-8000-000000000001';
const authoredPlans = {
  learn:{index:0,title:'Zakurzone Archiwa',action:'Ucz się wybranego zagadnienia',completion:'Poświęcono 20 minut na naukę',stat:2,minutes:20},
  move:{index:1,title:'Hartowanie stali',action:'Wybierz i wykonaj aktywność ruchową odpowiednią do swoich możliwości',completion:'Wykonano wybraną aktywność',stat:4,minutes:10},
  order:{index:2,title:'Odzyskać porządek',action:'Zrób jeden krok w wybranej odkładanej sprawie',completion:'Poświęcono 15 minut na wybraną sprawę',stat:5,minutes:15},
};

export function authoredOfferId(choice){
  return Object.hasOwn(authoredPlans,choice) ? 'kael-'+authoredVisit+'-'+authoredPlans[choice].index : null;
}

export function postAuthoredKaelOffer(data,choice,day){
  const id=authoredOfferId(choice);
  if(!id)return false;
  const {pending,accepted}=data.guildOffers;
  if(existingIds(data).has(id))return true;
  if(pending.length+accepted.length>=limit)return false;
  const plan=authoredPlans[choice];
  const [quest]=makeKaelQuests(authoredVisit,[plan],plan.minutes,day);
  pending.push({id,issuer:'kael',quest});
  return true;
}

export function authoredOfferState(data,choice){
  const id=authoredOfferId(choice);
  if(!id)return null;
  if(data.log.some(row=>row.id===id))return 'completed';
  if(data.quests.some(row=>row.id===id))return 'accepted';
  if(data.guildOffers.pending.some(row=>row.id===id))return 'pending';
  return null;
}
