import { glossary, layerMeta } from "../data/cases.js";

// Slides up from the bottom of the screen with a plain-English explanation
// of whichever tech tag the user just tapped.
export default function GlossaryDrawer({ term, onClose }) {
  if (!term) return null;
  const entry = glossary[term];
  if (!entry) return null;
  const meta = layerMeta[entry.layer];

  return (
    <div className="glossary-overlay" onClick={onClose}>
      <div className="glossary-panel" onClick={(e) => e.stopPropagation()}>
        <div className="glossary-head">
          <div>
            <div className="glossary-layer" style={{ color: meta.color }}>
              {meta.label}
            </div>
            <div className="glossary-term">{term}</div>
          </div>
          <button className="glossary-close" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <p className="glossary-text">{entry.text}</p>
      </div>
    </div>
  );
}
