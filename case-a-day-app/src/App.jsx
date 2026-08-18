import { useEffect, useMemo, useState } from "react";
import { cases, roadmap, framework } from "./data/cases.js";
import CaseCard from "./components/CaseCard.jsx";
import StreakBar from "./components/StreakBar.jsx";
import GlossaryDrawer from "./components/GlossaryDrawer.jsx";

const STREAK_KEY = "case-a-day-streak";
const LAST_VISIT_KEY = "case-a-day-last-visit";
const DAY_COUNT_KEY = "case-a-day-day-count";

function todayString() {
  return new Date().toISOString().slice(0, 10); // e.g. "2026-08-18"
}

function daysBetween(a, b) {
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((new Date(b) - new Date(a)) / msPerDay);
}

// Works out the streak count and which "day number" the visitor is on,
// using only the browser's local storage (no account or server needed).
function useStreak() {
  const [streak, setStreak] = useState(1);
  const [dayNumber, setDayNumber] = useState(1);

  useEffect(() => {
    const today = todayString();
    const lastVisit = localStorage.getItem(LAST_VISIT_KEY);
    let currentStreak = parseInt(localStorage.getItem(STREAK_KEY) || "0", 10);
    let currentDay = parseInt(localStorage.getItem(DAY_COUNT_KEY) || "0", 10);

    if (!lastVisit) {
      currentStreak = 1;
      currentDay = 1;
    } else if (lastVisit === today) {
      // Already visited today \u2014 keep numbers as they are.
      currentStreak = currentStreak || 1;
      currentDay = currentDay || 1;
    } else {
      const gap = daysBetween(lastVisit, today);
      currentDay = currentDay + 1;
      currentStreak = gap === 1 ? currentStreak + 1 : 1;
    }

    localStorage.setItem(LAST_VISIT_KEY, today);
    localStorage.setItem(STREAK_KEY, String(currentStreak));
    localStorage.setItem(DAY_COUNT_KEY, String(currentDay));

    setStreak(currentStreak);
    setDayNumber(currentDay);
  }, []);

  return { streak, dayNumber };
}

const TABS = [
  { key: "today", label: "Today" },
  { key: "basics", label: "Learn the Basics" },
  { key: "all", label: "All Cases" },
  { key: "roadmap", label: "Roadmap" },
];

export default function App() {
  const { streak, dayNumber } = useStreak();
  const [tab, setTab] = useState("today");
  const [glossaryTerm, setGlossaryTerm] = useState(null);

  // Cycle through the 3 written case studies so there's always a "today" case,
  // even after the initial 3 days.
  const todaysCase = useMemo(() => cases[(dayNumber - 1) % cases.length], [dayNumber]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">Case-a-Day</span>
          <span className="brand-title">Learn how real systems work</span>
        </div>
        <StreakBar streak={streak} />
      </header>

      <nav className="tab-row">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`tab-btn ${tab === t.key ? "active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "today" && (
        <>
          <p className="intro-note">
            One case study a day, broken into the same 5 steps every time \u2014
            so your brain starts recognizing the pattern instead of memorizing
            random facts. Tap any colored tag to learn what that tool does.
          </p>
          <CaseCard caseData={todaysCase} dayNumber={dayNumber} onOpenGlossary={setGlossaryTerm} />
        </>
      )}

      {tab === "basics" && (
        <>
          <p className="intro-note">
            Before diving into case studies, here's the framework every one of
            them follows: CRISP-DM. Think of it like opening a restaurant.
          </p>
          <h3 className="section-heading">The 5-step framework</h3>
          {framework.map((f) => (
            <div className="framework-card" key={f.stage}>
              <div className="framework-stage">{f.stage}</div>
              <p className="framework-analogy">{f.analogy}</p>
              <p className="framework-meaning">{f.meaning}</p>
            </div>
          ))}
          <h3 className="section-heading" style={{ marginTop: 26 }}>
            Tip
          </h3>
          <p className="intro-note" style={{ marginBottom: 0 }}>
            Before you read the "Modelling & Approach" part of any case,
            pause and guess it yourself first. Comparing your guess to the
            real answer is where the actual learning happens.
          </p>
        </>
      )}

      {tab === "all" && (
        <>
          <p className="intro-note">
            Browse any case whenever you like \u2014 you don't have to wait for
            "today" to revisit one.
          </p>
          {cases.map((c, i) => (
            <CaseCard key={c.id} caseData={c} dayNumber={i + 1} onOpenGlossary={setGlossaryTerm} />
          ))}
        </>
      )}

      {tab === "roadmap" && (
        <>
          <p className="intro-note">
            These are written in the same 5-step template as the cases above.
            Add your own using the same shape whenever you're ready to grow
            the curriculum.
          </p>
          <div className="roadmap-list">
            {roadmap.map((r, i) => (
              <div className="roadmap-item" key={r.topic}>
                <span className="roadmap-num">{i + 4}</span>
                <div>
                  <div className="roadmap-domain">{r.domain}</div>
                  <div className="roadmap-topic">{r.topic}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <p className="footer-note">Built for daily practice \u2014 come back tomorrow \ud83d\udd25</p>

      <GlossaryDrawer term={glossaryTerm} onClose={() => setGlossaryTerm(null)} />
    </div>
  );
}
