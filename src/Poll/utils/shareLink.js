const POLL_QUERY_KEY = "poll";

export function getPollIdFromUrl() {
  if (typeof window === "undefined") return null;
  const id = new URLSearchParams(window.location.search).get(POLL_QUERY_KEY);
  return id?.trim() || null;
}

export function setPollInUrl(pollId) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (pollId) {
    url.searchParams.set(POLL_QUERY_KEY, pollId);
  } else {
    url.searchParams.delete(POLL_QUERY_KEY);
  }
  window.history.replaceState({}, "", url);
}

export function buildShareUrl(pollId) {
  if (typeof window === "undefined") return "";
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set(POLL_QUERY_KEY, pollId);
  return url.toString();
}
