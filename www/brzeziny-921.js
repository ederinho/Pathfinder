export const brzezinyOffers = [
  {id:'brzeziny-route', key:'A', name:'Droga na nowo', issuer:'Alden',
    description:'Pomóc porównać szkice i rozpoznać bezpieczne dojście z wyznaczonej trasy.'},
  {id:'brzeziny-timber', key:'B', name:'Ręce do pracy', issuer:'Torven',
    description:'Przygotować zapasowe belki na stabilnym terenie i pomóc uporządkować materiały. Nie naprawiać przerwanego odcinka mostu.'},
  {id:'brzeziny-moths', key:'C', name:'Złote skrzydła', issuer:'Mira',
    description:'Pomóc spisać obserwacje Złotnic bez łapania i naruszania stanowiska.'},
];

export function brzezinyOfferStates(progress,state) {
  if (progress?.graphVersion!==2 || !state.visited.has('II.10')) return [];
  const open = /^(II\.10\.|II\.11(?:$|[ABC.]))/.test(state.id);
  return brzezinyOffers.map(offer=>{
    const work=state.facts.get('work'+offer.key);
    const accepted = progress.brzezinyOffers?.includes(offer.id) || work==='accepted';
    const status=work==='completed'?'completed':open?(accepted?'active':'available'):accepted?'withdrawn':null;
    return {...offer,status};
  }).filter(offer=>offer.status);
}

export function zlotnicaKnowledge(state) {
  if (!state) return 'none';
  if (state.facts.get('workC')==='completed') return 'documented';
  if (state.visited.has('II.08.watch')) return 'observed';
  if (state.visited.has('II.12.report.moths')) return 'hearsay';
  return 'none';
}
