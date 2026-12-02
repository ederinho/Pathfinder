import {privateFantasyText} from './chronicler-report-921.mjs';

const normalizeName = name => name.normalize('NFKC').trim().replace(/\s+/g,' ').toLocaleLowerCase('pl');
export const personalReport = row => /^personal-ai:[\da-f-]{36}$/i.test(row.id) && typeof row.title === 'string';
export const personalBeast = beast => !beast.id.startsWith('world:') && !beast.campaignId &&
  normalizeName(beast.name) !== 'złotnica';

export function applyPersonalReport(data, id, report, references, time, mergeWorld) {
  data.reports ??= [];
  data.beasts ??= [];
  const recordId = 'personal-ai:' + id;
  if (data.reports.some(row => row.id === recordId)) return;
  const {title,story,deeds,beasts} = report;
  if (!story && !deeds.length && !beasts.length) return;
  const local = data.beasts.filter(personalBeast);
  const touched = new Set();
  for (const [index,beast] of beasts.entries()) {
    const name = normalizeName(beast.name);
    if (name === 'złotnica') throw Error('canonical_beast');
    const sameName = local.find(row => normalizeName(row.name) === name);
    const target = beast.target ? local.find(row => row.id === references[beast.target]) : undefined;
    if ((beast.target && !target) || (sameName && target !== sameName)) throw Error('beast_conflict');
    const beastId = target?.id ?? 'ai-' + id + '-' + index;
    if (touched.has(beastId) || (!target && data.beasts.some(row => normalizeName(row.name) === name))) {
      throw Error('beast_conflict');
    }
    touched.add(beastId);
    mergeWorld(data,{
      id:beastId,name:beast.name,archetype:beast.archetype,
      description:beast.appearance,abilities:beast.behavior,danger:beast.danger,threat:beast.threat,
      status:target?.status??'active',weaknesses:beast.weaknesses,note:beast.encounter,
    },false,time);
  }
  const notes = [...new Set(deeds.map(row => row.title))];
  data.reports.push({id:recordId,time,title:story?title:'',story,notes});
}

export function checkPersonalRecord(row) {
  if (!personalReport(row) || !privateFantasyText(row.title,100,!row.story) ||
      !privateFantasyText(row.story,1600,true) || !Array.isArray(row.notes) ||
      row.notes.length > 5 || !row.notes.every(note=>privateFantasyText(note,120))) throw Error('invalid_personal_record');
}
