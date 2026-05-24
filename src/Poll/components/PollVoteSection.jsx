import PollResults from "./PollResults.jsx";
import SharePollLink from "./SharePollLink.jsx";

export default function PollVoteSection({ poll, myVoteIndex, onVote, showShare = true }) {
  const hasVoted = myVoteIndex !== null;

  return (
    <section className="card highlight">
      <h2>{poll.question}</h2>
      <p className="muted">
        {hasVoted
          ? "You voted. Each person can pick only one option."
          : "Select one option to cast your vote."}
      </p>

      <div className="vote-grid">
        {poll.options.map((option, idx) => (
          <button
            key={idx}
            type="button"
            className={`vote-btn${myVoteIndex === idx ? " selected" : ""}`}
            disabled={hasVoted}
            onClick={() => onVote(poll.id, idx)}
          >
            {option.text}
            {myVoteIndex === idx && (
              <span className="vote-check"> · Your vote</span>
            )}
          </button>
        ))}
      </div>

      {showShare && <SharePollLink pollId={poll.id} />}

      <PollResults poll={poll} />
    </section>
  );
}
