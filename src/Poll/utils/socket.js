import { io } from "socket.io-client";

function getSocketUrl() {
  if (typeof window === "undefined") return "http://localhost:4000";
  const { protocol, hostname } = window.location;
  return `${protocol}//${hostname}:4000`;
}

export const socket = io(getSocketUrl(), {
  autoConnect: false,
  reconnectionAttempts: 5,
});