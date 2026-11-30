const string = {type:'string'};
const object = properties => ({type:'object',additionalProperties:false,required:Object.keys(properties),properties});
const array = items => ({type:'array',items});
export const reportSchema = object({
  title:string, story:string,
  deeds:array(object({title:string,evidence:string})),
  beasts:array(object({
    target:string,name:string,archetype:string,appearance:string,behavior:string,
    danger:string,threat:{type:'integer'},weaknesses:string,encounter:string,
    status:{type:'string',enum:['active','retreat','defeated']},
  })),
});
export const responseVersion = 'pathfinder-personal-report-v1';
const fail = () => { throw Error('invalid_personal_report'); };
const exact = (v, keys) => v && typeof v === 'object' && !Array.isArray(v) &&
  Object.keys(v).length === keys.length && keys.every(k => Object.hasOwn(v,k));
const sized = (v,n,empty=false) => typeof v === 'string' && v.length <= n && (empty || Boolean(v.trim()));
// Basic identifiers can be removed locally. Names and street addresses still require review.
const identifying = /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?<!\d)(?:\+?48[ .-]?)?\d{3}[ .-]?\d{3}[ .-]?\d{3}(?!\d)|(?<!\d)\d{11}(?!\d)/giu;
export const anonymize = text => text.replace(identifying,'[usunięto]');
const forbidden = /Kroniki Zapomnianych Dróg|Wielkie Zatarcie|Ostatnia Latarnia|Brzeziny|Kael|Alden|Wyroczni[ae]|Edran|Secret Bible|<\/?(?:script|iframe)\b/iu;
export const privateFantasyText = (v,n,empty=false) =>
  sized(v,n,empty) && anonymize(v) === v && !forbidden.test(v);

export function reportInput(v) {
  if (!exact(v,['message','continuity','beasts']) || !sized(v.message,3000) ||
      !sized(v.continuity,500,true) || !Array.isArray(v.beasts) || v.beasts.length > 6) fail();
  const seen = new Set();
  for (const row of v.beasts) {
    if (!exact(row,['ref','name','archetype']) || !/^b[1-6]$/.test(row.ref) ||
        seen.has(row.ref) || !sized(row.name,100) || !sized(row.archetype,80,true)) fail();
    seen.add(row.ref);
  }
  return v;
}

export function reportResult(v,input,skipStory=false) {
  if (!exact(v,reportSchema.required) || (!skipStory && (!privateFantasyText(v.title,100) ||
      !privateFantasyText(v.story,1600) || v.story.trim().split(/\s+/u).length < 90 ||
      v.story.trim().split(/\s+/u).length > 165)) ||
      !Array.isArray(v.deeds) || v.deeds.length > 5 || !Array.isArray(v.beasts) || v.beasts.length > 3) fail();
  for (const deed of v.deeds) {
    if (!exact(deed,['title','evidence']) || !privateFantasyText(deed.title,120) ||
        !sized(deed.evidence,240) || !input.message.includes(deed.evidence)) fail();
  }
  const seen = new Set();
  for (const beast of v.beasts) {
    if (!exact(beast,Object.keys(reportSchema.properties.beasts.items.properties)) ||
        !Number.isInteger(beast.threat) || beast.threat < 1 || beast.threat > 5 ||
        !['active','retreat','defeated'].includes(beast.status) ||
        (beast.target !== '' && !input.beasts.some(row => row.ref === beast.target))) fail();
    for (const [field,limit] of Object.entries({name:100,archetype:80,appearance:440,behavior:440,danger:380,weaknesses:500,encounter:500})) {
      if (!privateFantasyText(beast[field],limit,field === 'weaknesses')) fail();
    }
    const key = beast.target || beast.name.normalize('NFKC').trim().toLocaleLowerCase('pl');
    if (seen.has(key)) fail();
    seen.add(key);
  }
  return v;
}

export function mockReport(input) {
  return {
    title:'Światło pod zadaszeniem',
    story:'Wędrowiec zatrzymał się pod drewnianą wiatą, gdy deszcz zaczął bębnić w dach. Na ławie leżały trzy mokre liście i kamień, którym ktoś przycisnął pustą kartkę. Nie próbował nadawać kartce znaczenia. Przesunął ją tylko dalej od krawędzi. Za wiatą droga znikała między głogami, lecz w kałużach wciąż odbijało się szare niebo. Siedział tak chwilę, słuchając, jak woda ścieka spod okapu. Gdy wiatr osłabł, podniósł kaptur i wyszedł. Najbliższy zakręt wyglądał tak samo jak wcześniej. Wędrowiec zapamiętał jednak prostą rzecz: od mokrej drogi można było na chwilę odpocząć, a potem znów ruszyć, nie szukając dla tej przerwy żadnego usprawiedliwienia.',
    deeds:[{title:'Krok na własnym szlaku',evidence:input.message.trim().slice(0,120)}],
    beasts:[{target:input.beasts[0]?.ref??'',name:input.beasts[0]?.name??'Strażnik Zasnutych Korytarzy',
      archetype:'Strażnik mgły',appearance:'Szary płaszcz nad pustą zbroją.',behavior:'Zawraca wędrowców pod znajome drzwi.',
      danger:'Odwleka wykonanie pierwszego kroku.',threat:2,weaknesses:'Podziel drogę na krótkie odcinki.',
      encounter:'Ślady zbroi urwały się za zakrętem.',status:'active'}],
  };
}
