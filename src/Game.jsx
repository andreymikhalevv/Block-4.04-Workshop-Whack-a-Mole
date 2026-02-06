import { useEffect, useRef, useState } from "react";
import Hole from "./Hole.jsx";

export default function Game({ onRestart }) {
  const HOLE_COUNT = 9; // change as desired
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(() =>
    Math.floor(Math.random() * HOLE_COUNT),
  );

  // Move mole when clicked
  function handleMoleClick() {
    setScore((s) => s + 1);
    setMoleIndex(Math.floor(Math.random() * HOLE_COUNT));
  }

  // Restart sends user back to welcome and passes score
  function handleRestart() {
    // pass score back to App so welcome can show high score or last score
    onRestart(score);
  }
  // reset local state in case user plays again (App will mount Game fresh)
  return (
    <main className="game">
      <header className="game-header">
        <div className="score">Score: {score}</div>
        <button onClick={handleRestart} className="restart">
          Restart
        </button>
      </header>

      <section className="holes">
        {Array.from({ length: HOLE_COUNT }).map((_, i) => (
          <Hole
            key={i}
            hasMole={i === moleIndex}
            onMoleClick={() => {
              // If timed mode and timeLeft === 0, ignore clicks
              handleMoleClick();
            }}
          />
        ))}
      </section>
    </main>
  );
}
