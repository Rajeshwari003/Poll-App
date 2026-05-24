import { v4 as uuidv4 } from "uuid";

/** In-memory poll storage (no external database). */
const polls = [];

function toPublicPoll(poll) {
  const { voters: _voters, ...publicPoll } = poll;
  return publicPoll;
}

export function getAllPolls() {
  return [...polls].reverse().map(toPublicPoll);
}

export function getPollById(id) {
  return polls.find((p) => p.id === id) ?? null;
}

export function getPublicPollById(id) {
  const poll = getPollById(id);
  return poll ? toPublicPoll(poll) : null;
}

export function createPoll(question, optionTexts) {
  const poll = {
    id: uuidv4(),
    question: question.trim(),
    options: optionTexts.map((text) => ({
      text: String(text).trim(),
      votes: 0,
    })),
    voters: {},
  };
  polls.push(poll);
  return toPublicPoll(poll);
}

/**
 * Record a vote. Returns null if poll does not exist or option index is invalid.
 */
export function recordVote(pollId, optionIndex, voterId) {
  const poll = getPollById(pollId);
  if (!poll) return { error: "not_found" };

  if (!voterId || typeof voterId !== "string") {
    return { error: "voter_id_required" };
  }

  if (
    !Number.isInteger(optionIndex) ||
    optionIndex < 0 ||
    optionIndex >= poll.options.length
  ) {
    return { error: "invalid_option" };
  }

  if (!poll.voters) poll.voters = {};

  if (poll.voters[voterId] !== undefined) {
    return {
      error: "already_voted",
      poll: toPublicPoll(poll),
      optionIndex: poll.voters[voterId],
    };
  }

  poll.voters[voterId] = optionIndex;
  poll.options[optionIndex].votes += 1;
  return { poll: toPublicPoll(poll) };
}
