import { Router } from "express";
import {
  createPoll,
  getAllPolls,
  getPublicPollById,
  recordVote,
} from "./pollStore.js";

export function createPollRouter(io) {
  const router = Router();

  router.get("/polls", (_req, res) => {
    res.json(getAllPolls());
  });

  router.get("/polls/:id", (req, res) => {
    const poll = getPublicPollById(req.params.id);
    if (!poll) {
      return res.status(404).json({ error: "Poll not found." });
    }
    res.json(poll);
  });

  router.post("/polls", (req, res) => {
    const { question, options } = req.body;

    if (!question?.trim()) {
      return res.status(400).json({ error: "Question is required." });
    }

    if (!Array.isArray(options) || options.length < 2) {
      return res.status(400).json({ error: "At least 2 options are required." });
    }

    const cleanedOptions = options
      .map((o) => String(o).trim())
      .filter(Boolean);

    if (cleanedOptions.length < 2) {
      return res.status(400).json({ error: "At least 2 non-empty options are required." });
    }

    const poll = createPoll(question, cleanedOptions);
    io.emit("poll-created", poll);
    res.status(201).json(poll);
  });

  router.post("/polls/:id/vote", (req, res) => {
    const optionIndex = Number(req.body.optionIndex);
    const voterId = req.body.voterId;
    const result = recordVote(req.params.id, optionIndex, voterId);

    if (result.error === "not_found") {
      return res.status(404).json({ error: "Poll not found. It may have been removed." });
    }

    if (result.error === "voter_id_required") {
      return res.status(400).json({ error: "Voter id is required." });
    }

    if (result.error === "invalid_option") {
      return res.status(400).json({ error: "Invalid option index." });
    }

    if (result.error === "already_voted") {
      return res.status(409).json({
        error: "You have already voted on this poll.",
        poll: result.poll,
        optionIndex: result.optionIndex,
      });
    }

    io.emit("poll-updated", result.poll);
    res.json(result.poll);
  });

  return router;
}
