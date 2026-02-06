export default function Welcome({ onPlay, scores }) {
  return (
    <main className="welcome">
      <h1>Wack a Mole</h1>
      <p>
        Welcome to Whack a Mole! Whack a mole to earn points. How many can you
        get?
      </p>
      <button onClick={onPlay} className="play-button">
        Play
      </button>

      {scores.length > 0 && (
        <ul className="score-list">
          {scores.map((s, i) => (
            <li key={i}>Score: {s}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
