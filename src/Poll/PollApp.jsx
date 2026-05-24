import { useCallback, useEffect, useState } from "react";
import CreatePollForm from "./components/CreatePollForm.jsx";
import PollList from "./components/PollList.jsx";
import PollVoteSection from "./components/PollVoteSection.jsx";
import { castVote, createPoll, fetchPollById, fetchPolls } from "./utils/api.js";
import { computePoll } from "./utils/computePoll.js";
import { getPollIdFromUrl, setPollInUrl } from "./utils/shareLink.js";
import { socket } from "./utils/socket.js";
import { getVoterId } from "./utils/voterId.js";
import { getMyVote, setMyVote } from "./utils/voteStorage.js";
import "./poll.css";

export default function PollApp() {
  const [polls, setPolls] = useState([]);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [myVoteIndex, setMyVoteIndex] = useState(null);
  const [sharedPollId] = useState(() => getPollIdFromUrl());
  const isSharedView = Boolean(sharedPollId);

  const applyPollUpdate = useCallback((rawPoll) => {
    const formatted = computePoll(rawPoll);
    setPolls((prev) => {
      const exists = prev.some((p) => p.id === formatted.id);
      if (!exists) return [formatted, ...prev];
      return prev.map((p) => (p.id === formatted.id ? formatted : p));
    });
    setSelectedPoll((prev) =>
      prev && prev.id === formatted.id ? formatted : prev
    );
    return formatted;
  }, []);

  const selectPoll = useCallback((poll) => {
    setSelectedPoll(poll);
    setPollInUrl(poll?.id ?? null);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    (async () => {
      try {
        const data = await fetchPolls(controller.signal);
        if (cancelled) return;
        const formatted = data.map(computePoll);
        setPolls(formatted);
        setSelectedPoll((prev) => {
          if (!prev) return prev;
          return formatted.find((p) => p.id === prev.id) ?? null;
        });
        setError("");
      } catch (err) {
        if (cancelled || err.name === "AbortError") return;
        setError("Failed to load polls. Start the backend: npm run server");
      }
    })();

    socket.connect();

    const onCreated = (poll) => applyPollUpdate(poll);
    const onUpdated = (poll) => applyPollUpdate(poll);

    socket.on("poll-created", onCreated);
    socket.on("poll-updated", onUpdated);

    return () => {
      cancelled = true;
      controller.abort();
      socket.off("poll-created", onCreated);
      socket.off("poll-updated", onUpdated);
      socket.disconnect();
    };
  }, [applyPollUpdate]);

  useEffect(() => {
    if (!sharedPollId) return;

    const controller = new AbortController();
    let cancelled = false;

    (async () => {
      try {
        const raw = await fetchPollById(sharedPollId, controller.signal);
        if (cancelled) return;
        const formatted = applyPollUpdate(raw);
        selectPoll(formatted);
        setError("");
      } catch (err) {
        if (cancelled || err.name === "AbortError") return;
        setError("This poll link is invalid or the server is not running.");
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [sharedPollId, applyPollUpdate, selectPoll]);

  useEffect(() => {
    if (selectedPoll) {
      setMyVoteIndex(getMyVote(selectedPoll.id));
    } else {
      setMyVoteIndex(null);
    }
  }, [selectedPoll?.id]);

  const handleCreate = async (question, options) => {
    setError("");
    setSuccess("");

    if (!question) {
      setError("Please enter a poll question.");
      return;
    }
    if (options.length < 2) {
      setError("Please enter at least 2 non-empty options.");
      return;
    }

    try {
      const poll = await createPoll(question, options);
      const formatted = applyPollUpdate(poll);
      selectPoll(formatted);
      setSuccess("Poll created. Copy the share link below to invite friends.");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleVote = async (pollId, optionIndex) => {
    setError("");
    setSuccess("");

    if (getMyVote(pollId) !== null) {
      setError("You have already voted on this poll. Only one option per person.");
      return;
    }

    try {
      const poll = await castVote(pollId, optionIndex, getVoterId());
      setMyVote(pollId, optionIndex);
      setMyVoteIndex(optionIndex);
      const formatted = applyPollUpdate(poll);
      selectPoll(formatted);
      setSuccess("Vote recorded. Results updated live.");
    } catch (err) {
      if (err.poll) applyPollUpdate(err.poll);
      if (typeof err.optionIndex === "number") {
        setMyVote(pollId, err.optionIndex);
        setMyVoteIndex(err.optionIndex);
      }
      setError(err.message);
    }
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>Poll App</h1>
        <p>
          {isSharedView
            ? "Cast your vote below. Results update live for everyone."
            : "Create polls, vote, and watch live percentage results update instantly."}
        </p>
      </header>

      {!isSharedView && <CreatePollForm onCreate={handleCreate} />}

      {(error || success) && (
        <div
          className={`message ${error ? "error" : "success"}`}
          role="alert"
        >
          {error || success}
        </div>
      )}

      {!isSharedView && (
        <PollList
          polls={polls}
          selectedId={selectedPoll?.id}
          onSelect={selectPoll}
        />
      )}

      {selectedPoll && (
        <PollVoteSection
          poll={selectedPoll}
          myVoteIndex={myVoteIndex}
          onVote={handleVote}
          showShare={!isSharedView}
        />
      )}
    </div>
  );
}
