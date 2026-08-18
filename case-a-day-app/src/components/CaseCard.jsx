import TechTag from "./TechTag.jsx";
import CopyPromptButton from "./CopyPromptButton.jsx";

const STAGE_ORDER = [
  { key: "business", label: "Business Understanding" },
  { key: "data", label: "Data Understanding" },
  { key: "modelling", label: "Modelling & Approach" },
  { key: "evaluation", label: "Evaluation" },
  { key: "deployment", label: "Deployment & Impact" },
];

export default function CaseCard({ caseData, dayNumber, onOpenGlossary }) {
  return (
    <article className="case-card">
      <div className="case-eyebrow">
        <span className="stamp">Day {dayNumber}</span>
        <span>{caseData.domain}</span>
      </div>

      <h2 className="case-title">{caseData.title}</h2>
      <p className="case-business">{caseData.business}</p>

      {STAGE_ORDER.map((stage, i) => (
        <div className="stage-block" key={stage.key}>
          <div className="stage-label">
            <span className="stage-num">{i + 1}</span>
            {stage.label}
          </div>
          <p className="stage-text">{caseData.stages[stage.key]}</p>
        </div>
      ))}

      <div className="stack-title">Technology stack used in this system</div>
      <div className="tag-list">
        {caseData.stack.map((item) => (
          <TechTag key={item.name} name={item.name} onOpen={onOpenGlossary} />
        ))}
      </div>

      <CopyPromptButton prompt={caseData.prompt} />
    </article>
  );
}
