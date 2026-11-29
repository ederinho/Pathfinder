const panoramas = Object.freeze({
  hall:'01_sala_gildii',market:'02_kram_rovana',archive:'03_archiwum_edrana',
  chamber:'04_komnata_wedrowca',sanctuary:'05_pracownia_veyry',
  courtyard:'06_dziedziniec_ostatniej_latarni',road:'07_brzeziny',
  workshop:'08_warsztat_torvena',herbalist:'09_dom_miry',
  bridge:'10_stary_most',mill:'11_stary_mlyn_wodny',stone:'12_kamien_pod_korzeniami',
});

const silhouettes = new Set(['alden','edran','lita','mira','morrigan','neri','rovan','silas','tarek','torven']);

export const panorama = id => Object.hasOwn(panoramas,id)
  ? './immersion-art/locations/'+panoramas[id]+'.webp' : null;

export const silhouette = id => silhouettes.has(id) ? './immersion-art/npc/'+id+'.webp' : null;

const areas = [
  [/^I\.00/, 'courtyard'],[/^I\.01(?:\.|$)/,'courtyard'],
  [/^I\.(05|07)(?:\.|$)/,'chamber'],[/^I\.19(?:\.|$)/,'courtyard'],
  [/^II\.(02|07|08|11A)(?:\.|$)/,'bridge'],[/^II\.09(?:\.|$)/,'stone'],
  [/^II\.11B(?:\.|$)/,'workshop'],[/^II\.(05|11C)(?:\.|$)/,'herbalist'],
  [/^II\.15(?:\.|$)/,'mill'],[/^II\.20(?:\.|$)/,'archive'],
  [/^DF\.02(?:\.|$)/,'courtyard'],
];

export function narrativeBackdrop(id,theme) {
  return areas.find(([match])=>match.test(id))?.[1] ?? theme;
}
