import { useState } from "react";

// A button that copies a ready-made follow-up question to the clipboard,
// so the user can paste it straight into any AI chatbot to go deeper.
export default function CopyPromptButton({ prompt }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch (err) {
      // Some browsers block clipboard access without a secure (https) context.
      // Fall back to a manual selection prompt so it still works.
      window.prompt("Copy this text manually:", prompt);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="copy-row">
      <button
        type="button"
        className={`copy-btn ${copied ? "copied" : ""}`}
        onClick={handleCopy}
      >
        {copied ? "✓ Copied!" : "📋 Copy prompt for chatbot"}
      </button>
      <span className="copy-hint">
        Paste this into Claude (or any AI chat) to ask follow-up questions.
      </span>
    </div>
  );
}
