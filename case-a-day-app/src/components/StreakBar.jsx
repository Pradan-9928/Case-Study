export default function StreakBar({ streak }) {
  return (
    <div className="streak-chip" title="Come back once a day to grow your streak">
      🔥 <strong>{streak}</strong> day{streak === 1 ? "" : "s"}
    </div>
  );
}
