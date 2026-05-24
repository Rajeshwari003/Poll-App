# Voting / Poll App

Create polls, vote on options, and see **live results** (vote counts + percentages). Data is stored **in memory** on the server (resets when the server restarts).

## File structure

```
src/Poll/
├── README.md                 ← this file
├── PollApp.jsx               ← main React app
├── poll.css                  ← styles
├── backend/
│   ├── server.js             ← Express + Socket.IO entry
│   ├── pollStore.js          ← in-memory polls & votes
│   └── pollRoutes.js         ← REST API routes
├── components/
│   ├── CreatePollForm.jsx    ← create poll UI
│   ├── PollList.jsx          ← list of polls
│   ├── PollVoteSection.jsx   ← vote buttons + results
│   └── PollResults.jsx       ← bars, counts, percentages
└── utils/
    ├── api.js                ← fetch helpers
    ├── computePoll.js        ← percentage calculations
    └── socket.js             ← live updates client
```

## Run instructions

From the project root (`myreactp`):

### 1. Install dependencies (once)

```bash
npm install
```

### 2. Start the backend (terminal 1)

```bash
npm run server
```

API: `http://localhost:4000`

### 3. Start the frontend (terminal 2)

```bash
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/polls` | List all polls |
| GET | `/api/polls/:id` | Get one poll (for share links) |
| POST | `/api/polls` | Create poll `{ question, options: string[] }` |
| POST | `/api/polls/:id/vote` | Vote `{ optionIndex, voterId }` |

- **404** if voting on a non-existent poll (`Poll not found`)
- **400** for invalid option index or validation errors

## Features

- Create a poll with a question and 2+ options
- **Share link** — copy the link from a poll; friends open `?poll=<id>` to vote
- Vote on any listed poll (votes stored on the server; one vote per browser per poll)
- Live results via Socket.IO (`poll-created`, `poll-updated`)
- Each option shows **vote count**, **percentage**, and a progress bar

## Sharing with friends

1. Run **both** `npm run server` and `npm run dev`.
2. Create a poll and select it (or open it from the list).
3. Click **Copy link** in the “Share with friends” box.
4. Send the link (chat, email, etc.). Example: `http://localhost:5173/?poll=abc-123-...`
5. Your friend opens the link, picks an option, and their vote is saved on your backend.

**Same Wi‑Fi:** Run `npm run dev` and share the **Network** URL Vite prints (e.g. `http://192.168.x.x:5173/?poll=...`). Keep `npm run server` running on your PC.

**Internet:** Deploy the app or use a tunnel (e.g. ngrok) and share that public URL.
