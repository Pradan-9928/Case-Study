import { glossary, layerMeta } from "../data/cases.js";

// A small clickable "stamp" for one piece of technology (e.g. "Redis").
// Clicking it opens the glossary drawer with a beginner-friendly explanation.
export default function TechTag({ name, onOpen }) {
  const entry = glossary[name];
  const meta = entry ? layerMeta[entry.layer] : null;
  const color = meta ? meta.color : "#5a5648";

  return (
    <button
      type="button"
      className="tech-tag"
      style={{ color }}
      onClick={() => onOpen(name)}
      aria-label={`What is ${name}? Tap to learn more.`}
    >
      <span className="dot" />
      {name}
    </button>
  );
}
