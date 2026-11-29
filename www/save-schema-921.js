// These versions describe local data, independently of the application version and encryption.
export const SAVE_SCHEMA = 2;
export const NARRATIVE_GRAPH = 2;

// Translation only, without gameplay effects. Keys are the source schema and source graph.
export const narrativeAliases = Object.freeze({
  '1:1': Object.freeze({
    scenes: Object.freeze({}),
    nodes: Object.freeze({prologue:Object.freeze({}),brzeziny:Object.freeze({})}),
    choices: Object.freeze({}),
  }),
});

export function checkSaveVersions(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('Nieprawidłowe dane zapisu.');
  const schema = Object.hasOwn(data,'saveSchema') ? data.saveSchema : 1;
  if (schema !== 1 && schema !== SAVE_SCHEMA) throw Error('Nieobsługiwana wersja danych zapisu.');
  const graph = Object.hasOwn(data,'narrativeGraph') ? data.narrativeGraph : 1;
  if ((graph !== 1 && graph !== NARRATIVE_GRAPH) || (graph === NARRATIVE_GRAPH && schema !== SAVE_SCHEMA)) throw Error('Nieobsługiwana wersja grafu fabularnego.');
  if (schema === SAVE_SCHEMA && (!Object.hasOwn(data,'narrativeGraph') || data.economy?.version !== 3))
    throw Error('Niepełne metadane zapisu.');
  return {schema,graph};
}

function alias(table, id) {
  return typeof id === 'string' && Object.hasOwn(table,id) ? table[id] : id;
}

export function applyNarrativeAliases(data, aliases, replay) {
  if (data.storyWorld) data.storyWorld.node = alias(aliases.nodes.prologue,data.storyWorld.node);
  if (data.beyond?.chapter) data.beyond.chapter.node = alias(aliases.nodes.brzeziny,data.beyond.chapter.node);
  if (data.authoredCampaign) {
    const progress = data.authoredCampaign;
    if (Object.hasOwn(progress,'sceneId')) progress.sceneId = alias(aliases.scenes,progress.sceneId);
    if (Object.keys(aliases.choices).length) progress.trail = replay(progress.trail,aliases.choices).trail;
  }
}
