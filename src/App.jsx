import { useState } from "react";
import Welcome from "./Welcome.jsx";
import Game from "./Game.jsx";

export default function App() {
  const [playing, setPlaying] = useState(false);
  const [scores, setScores] = useState([]);

  function handleStart() {
    setPlaying(true);
  }

  function handleRestart(score) {
    setScores((prev) => [...prev, score]);
    setPlaying(false);
  }

  return (
    <div className="app">
      {playing ? (
        <Game onRestart={handleRestart} />
      ) : (
        <Welcome onPlay={handleStart} scores={scores} />
      )}
    </div>
  );
}
