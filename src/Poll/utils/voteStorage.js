const PREFIX = "poll-vote:";

function key(pollId) {
  return `${PREFIX}${pollId}`;
}

export function getMyVote(pollId) {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(key(pollId));
  if (raw === null) return null;
  const index = Number(raw);
  return Number.isInteger(index) ? index : null;
}

export function setMyVote(pollId, optionIndex) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key(pollId), String(optionIndex));
}
