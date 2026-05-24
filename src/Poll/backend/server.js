import cors from "cors";
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import { createPollRouter } from "./pollRoutes.js";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: "*" },
});

app.use(cors());
app.use(express.json());

app.use("/api", createPollRouter(io));

const PORT = 4000;
httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`Poll API running at http://localhost:${PORT}`);
});
