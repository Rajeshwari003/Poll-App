import { useState } from "react";
import { buildShareUrl } from "../utils/shareLink.js";

export default function SharePollLink({ pollId }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = buildShareUrl(pollId);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="share-link">
      <label className="field">
        <span>Share link</span>
        <input type="text" readOnly value={shareUrl} onFocus={(e) => e.target.select()} />
      </label>
      <button type="button" className="btn secondary" onClick={handleCopy}>
        {copied ? "Copied!" : "Copy link"}
      </button>
    </div>
  );
}
