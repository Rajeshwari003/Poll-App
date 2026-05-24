function getApiBase() {
  if (typeof window === "undefined") return "http://localhost:4000/api";
  const { protocol, hostname } = window.location;
  return `${protocol}//${hostname}:4000/api`;
}

export async function fetchPolls(signal) {
  const res = await fetch(`${getApiBase()}/polls`, { signal });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || "Failed to load polls");
  }
  return res.json();
}

export async function fetchPollById(pollId, signal) {
  const res = await fetch(`${getApiBase()}/polls/${pollId}`, { signal });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Poll not found");
  return data;
}

export async function createPoll(question, options) {
  const res = await fetch(`${getApiBase()}/polls`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, options }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to create poll");
  return data;
}

export async function castVote(pollId, optionIndex, voterId) {
  const res = await fetch(`${getApiBase()}/polls/${pollId}/vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ optionIndex, voterId }),
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.error || "Vote failed");
    if (data.poll) err.poll = data.poll;
    if (typeof data.optionIndex === "number") err.optionIndex = data.optionIndex;
    throw err;
  }
  return data;
}
