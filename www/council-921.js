const projects = ['crown', 'free', 'pact'];
const members = ['kael', 'morrigan', 'edran', 'veyra'];

function count(ballot, eligible) {
  if (!ballot || Object.keys(ballot).length !== members.length) throw Error('council ballot');
  const counts = new Map(eligible.map(id => [id, 0]));
  for (const member of members) {
    if (!Object.hasOwn(ballot, member)) throw Error('council member');
    const vote = ballot[member];
    if (vote === null) continue;
    if (!counts.has(vote)) throw Error('council project');
    counts.set(vote, counts.get(vote) + 1);
  }
  return counts;
}

// Feasibility and positions are supplied by the story, never by the player's wallet.
export function resolveCouncil({feasible, first, second, preference}) {
  const eligible = projects.filter(id => feasible.includes(id));
  const votes = count(first, eligible);
  const won = [...votes].find(([, total]) => total >= 3);
  if (won) {
    if (second !== undefined) throw Error('council already decided');
    return {ending: won[0], round: 1};
  }
  const finalists = [...eligible].sort((a, b) =>
    votes.get(b) - votes.get(a) || Number(b === preference) - Number(a === preference)).slice(0, 2);
  if (second === undefined && finalists.length > 1) return {finalists};
  const finalVotes = second === undefined ? new Map() : count(second, finalists);
  const decided = [...finalVotes].find(([, total]) => total >= 3);
  return {ending: decided?.[0] ?? 'free', round: second === undefined ? 1 : 2, fallback: !decided};
}
