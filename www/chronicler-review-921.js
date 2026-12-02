import {anonymize} from './chronicler-report-921.mjs';

// Conservative flags for review. Patterns do not prove that the remaining text is anonymous.
const identifiers = [
 /\b(?:ul\.|al\.|pl\.|os\.)\s+[\p{L} .'-]+\s+\d+[\p{L}/-]*/iu,
 /\b(?:ulica|ulicy|aleja|alei|placu|osiedle)\s+[\p{L} .'-]+\s+\d+[\p{L}/-]*/iu,
 /\b\d{2}-\d{3}\b/u,
 /(?:^|\s)@[\p{L}\d_.-]{2,}/u,
 /\b(?:pesel|nip|regon|nr klienta|nr sprawy|login)\s*[:#]?\s*[\w/-]{3,}/iu,
 /\b(?:nazywa się|nazywam się|pan|pani|imię i nazwisko:)\s+\p{Lu}[\p{Ll}-]+\s+\p{Lu}[\p{Ll}-]+/u,
 /(?:^|[^\p{L}])(?:Jan|Anna|Maria|Piotr|Adam|Paweł|Tomasz|Katarzyna|Agnieszka|Michał|Marek|Ewa|Zofia|Jakub)\s+\p{Lu}[\p{Ll}-]+/u,
 /(?:^|[^\p{L}])\p{Lu}[\p{Ll}-]{4,}\s+\p{Lu}[\p{Ll}-]*(?:ski|ska|cki|cka|dzki|dzka|wicz)(?!\p{L})/u,
];
export function needsPrivacyReview(text){
 return anonymize(text)!==text||identifiers.some(pattern=>pattern.test(text));
}

const themes=[
 /odkłada|prokrastyn|zwleka|pierwsz\p{L}* krok|nie\s+mo[żg]\p{L}*\s+zaczą|trudn\p{L}*\s+zaczą|trudn\p{L}*\s+rozpocz/iu,
 /perfekcj|doskonało|bezbłęd|lęk przed pomyłk/iu,
 /przeciąże|za dużo|nadmiar|wyczerp|brak sił/iu,
 /katastrof|zamartwia|niepewn|lęk przed przysz/iu,
 /samotno|izolac|odcięci|brak blisko/iu,
 /rozprosze|dekoncent|skupie|utrzymać uwagę/iu,
];
const normalize = text => text.normalize('NFKC').toLocaleLowerCase('pl').trim().replace(/\s+/gu,' ');
function profile(beast){
 const parts=[beast.archetype,beast.danger,beast.behavior??beast.abilities,beast.description??beast.appearance,beast.weaknesses].filter(Boolean).map(normalize);
 const text=parts.join(' ');
 return {
  themes:themes.map(pattern=>pattern.test(text)),
  words:new Set(text.match(/\p{L}{5,}/gu)??[]),
  archetype:parts[0]&&beast.archetype?normalize(beast.archetype):'',
 };
}
export function beastCandidates(proposal,existing,suggestedId){
 const source=profile(proposal);
 return existing.flatMap(beast=>{
  const target=profile(beast);
  const sameName=normalize(beast.name)===normalize(proposal.name);
  const similar=source.themes.some((matched,i)=>matched&&target.themes[i])||
    Boolean(source.archetype&&source.archetype===target.archetype)||
    [...source.words].filter(word=>target.words.has(word)).length>=3;
  const reason=beast.id===suggestedId?'wskazanie w raporcie':sameName?'ta sama nazwa':similar?'podobny opis trudności':'';
  return reason?[{id:beast.id,name:beast.name,reason}]:[];
 });
}
