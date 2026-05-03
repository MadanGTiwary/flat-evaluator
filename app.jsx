import { useState } from "react";

const criteria = [
  { name: "Metro Distance", weight: 5 },
  { name: "Gym Nearby", weight: 4 },
  { name: "Workspace Space", weight: 5 },
  { name: "Sunlight", weight: 5 },
  { name: "Attached Washroom", weight: 5 },
  { name: "Room Size", weight: 4 },
  { name: "Rent Value", weight: 5 },
  { name: "Setup Cost", weight: 4 },
  { name: "No Brokerage", weight: 5 },
  { name: "Cook/Maid", weight: 4 },
  { name: "Flatmate Vibe", weight: 5 },
  { name: "Lifestyle Match", weight: 4 },
  { name: "Surroundings", weight: 4 },
  { name: "Noise Level", weight: 3 }
];

export default function App() {
  const [flats, setFlats] = useState([]);
  const [current, setCurrent] = useState({ name: "", scores: {} });

  const setScore = (key, value) => {
    setCurrent({
      ...current,
      scores: { ...current.scores, [key]: value }
    });
  };

  const totalScore = (scores) =>
    criteria.reduce((sum, c) => sum + (scores[c.name] || 0) * c.weight, 0);

  const getDecision = (score) => {
    if (score >= 50) return "TAKE IT ✅";
    if (score >= 42) return "STRONG 👍";
    if (score >= 35) return "AVERAGE 🤔";
    return "SKIP ❌";
  };

  const saveFlat = () => {
    if (!current.name) return;
    setFlats([...flats, current]);
    setCurrent({ name: "", scores: {} });
  };

  const bestFlat = () => {
    if (flats.length === 0) return null;
    return flats.reduce((best, f) =>
      totalScore(f.scores) > totalScore(best.scores) ? f : best
    );
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Flat Finder</h1>

      <input
        placeholder="Flat Name"
        value={current.name}
        onChange={(e) => setCurrent({ ...current, name: e.target.value })}
        className="w-full mb-4 p-2 border rounded-xl"
      />

      {criteria.map((c) => (
        <div key={c.name} className="mb-3">
          <div className="text-sm mb-1">{c.name}</div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setScore(c.name, n)}
                className={`flex-1 py-2 rounded-xl border ${
                  current.scores[c.name] === n
                    ? "bg-black text-white"
                    : "bg-white"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={saveFlat}
        className="w-full py-3 bg-blue-600 text-white rounded-2xl mt-4"
      >
        Save Flat
      </button>

      <div className="mt-6">
        <h2 className="font-semibold mb-2">Saved Flats</h2>
        {flats.map((f, i) => {
          const score = totalScore(f.scores);
          return (
            <div key={i} className="p-3 border rounded-xl mb-2">
              <div className="font-medium">{f.name}</div>
              <div>Score: {score}</div>
              <div>{getDecision(score)}</div>
            </div>
          );
        })}
      </div>

      {bestFlat() && (
        <div className="mt-6 p-4 bg-green-100 rounded-2xl">
          <div className="font-semibold">Best Option</div>
          <div>{bestFlat().name}</div>
          <div>
            Score: {totalScore(bestFlat().scores)} ({getDecision(
              totalScore(bestFlat().scores)
            )})
          </div>
        </div>
      )}
    </div>
  );
}
