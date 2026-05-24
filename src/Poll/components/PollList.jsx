export default function PollList({ polls, selectedId, onSelect }) {
  return (
    <section className="card">
      <h2>Available Polls</h2>
      <div className="poll-list">
        {polls.length === 0 ? (
          <p className="muted">No polls yet. Create one above.</p>
        ) : (
          polls.map((poll) => (
            <button
              key={poll.id}
              type="button"
              className={`poll-item ${selectedId === poll.id ? "active" : ""}`}
              onClick={() => onSelect(poll)}
            >
              <span className="poll-item-question">{poll.question}</span>
              <span className="poll-item-meta">{poll.totalVotes} votes</span>
            </button>
          ))
        )}
      </div>
    </section>
  );
}
