export default function PollResults({ poll }) {
  const total = poll.totalVotes ?? 0;

  return (
    <div className="results">
      <h3>Live Results</h3>
      <p className="results-total">
        Total votes: <strong>{total}</strong>
      </p>

      {poll.options.map((option, index) => (
        <div key={index} className="result-row">
          <div className="result-header">
            <span className="result-label">{option.text}</span>
            <span className="result-meta">
              {option.votes} vote{option.votes === 1 ? "" : "s"} ·{" "}
              <strong>{option.percentage}%</strong>
            </span>
          </div>
          <div className="bar" aria-label={`${option.percentage}% for ${option.text}`}>
            <div
              className="bar-fill"
              style={{ width: `${option.percentage}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
