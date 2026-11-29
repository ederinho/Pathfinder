// Autorska fabuła ma własny przebieg, niezależny od ekonomii i zegara.
export function openNarrative(graph, trail = [], aliases = {}) {
  let id = graph.start;
  const facts = new Map();
  const journal = [];
  const world = new Map(), presence = new Map(), decisions = new Map(), playerKnowledge = new Map();
  const npcKnowledge = new Map(), reactions = new Set();
  const tracks = {fact:world,presence,choice:decisions,knowledge:playerKnowledge};
  const history = [];
  const visited = new Set();
  const resolvedTrail = [];
  function choices() {
    return (graph.scenes[id]?.choices ?? []).filter(choice =>
      Object.entries(choice.when ?? {}).every(([key, value]) => (facts.get(key) ?? null) === value) &&
      Object.entries(choice.unless ?? {}).every(([key,value]) => (facts.get(key) ?? null) !== value));
  }
  for (const key of trail) {
    const scene = graph.scenes[id];
    const scoped = Object.hasOwn(aliases,id) ? aliases[id] : {};
    const choiceId = Object.hasOwn(scoped,key) ? scoped[key] : key;
    const choice = choices().find(option => option.id === choiceId);
    if (!choice || !scene || !Object.hasOwn(graph.scenes, choice.to)) throw Error('narrative trail');
    visited.add(id);
    resolvedTrail.push(choice.id);
    history.push({scene,choice});
    if (scene.record !== false) journal.push({id, day: scene.day, title: scene.title, choice: choice.label});
    for (const [fact, value] of Object.entries(choice.set ?? {})) facts.set(fact, value);
    for (const [event,detail] of Object.entries(choice.event ?? {})) {
      for (const [field,track] of Object.entries(tracks)) {
        if (Object.hasOwn(detail,field)) track.set(event,detail[field]);
      }
      if (detail.reaction) reactions.add(detail.reaction);
      for (const npc of detail.witnesses??[]) {
        if (!npcKnowledge.has(npc)) npcKnowledge.set(npc,new Set());
        npcKnowledge.get(npc).add(event);
      }
    }
    id = choice.to;
  }
  return {id, facts, world, presence, decisions, playerKnowledge, npcKnowledge, reactions, journal, visited, history, trail:resolvedTrail, choices: choices().filter(choice => !choice.legacy)};
}

export function narrativeStep(graph, progress, expected, choiceId) {
  if (progress.trail.length !== expected) return false;
  const state = openNarrative(graph, progress.trail);
  if (!state.choices.some(choice => choice.id === choiceId)) return false;
  progress.trail.push(choiceId);
  return true;
}

export function availableConversation(pool, {npc, location, day, facts, recent}) {
  const eligible = pool.filter(item => item.npc === npc && item.location === location &&
    day >= (item.firstDay ?? 1) && day <= (item.lastDay ?? 66) &&
    Object.entries(item.when ?? {}).every(([key, value]) => (facts.get(key) ?? null) === value) &&
      Object.entries(item.unless ?? {}).every(([key,value]) => (facts.get(key) ?? null) !== value));
  const priority = eligible.reduce((highest, item) => Math.max(highest, item.priority ?? 0), -Infinity);
  const preferred = eligible.filter(item => (item.priority ?? 0) === priority);
  return preferred.find(item => !recent.includes(item.id)) ??
    [...recent].reverse().map(id => preferred.find(item => item.id === id)).find(Boolean) ??
    preferred[0];
}
