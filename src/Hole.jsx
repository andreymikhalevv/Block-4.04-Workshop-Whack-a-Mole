export default function Hole({ hasMole, onMoleClick }) {
  return (
    <div className={`hole ${hasMole ? "has-mole" : ""}`}>
      {hasMole ? (
        <button className="mole" onClick={onMoleClick} aria-label="mole">
          <img src={hasMole ? "/mole.png" : "/hole.png"} />
        </button>
      ) : (
        <div className="empty" />
      )}
    </div>
  );
}
