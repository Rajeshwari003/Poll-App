/** Add totalVotes and percentage per option for display. */
export function computePoll(poll) {
  const totalVotes = poll.options.reduce(
    (sum, opt) => sum + (opt.votes ?? 0),
    0
  );

  return {
    ...poll,
    totalVotes,
    options: poll.options.map((opt) => ({
      ...opt,
      votes: opt.votes ?? 0,
      percentage:
        totalVotes === 0
          ? 0
          : Number((((opt.votes ?? 0) / totalVotes) * 100).toFixed(1)),
    })),
  };
}
