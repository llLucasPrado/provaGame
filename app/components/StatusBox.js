export default function StatusBox({ character, variant }) {
  const percent = Math.max(
    0,
    Math.min(100, (character.life / character.maxLife) * 100),
  );

  return (
    <div className={`status-box ${variant}`}>
      <div className="status-top">
        <span className="character-name">{character.name}</span>
        <span className="character-level">Lv{character.level}</span>
      </div>

      <div className="hp-row">
        <span className="hp-label">HP</span>
        <div className="hp-bar">
          <div
            className={`hp-fill ${
              percent > 50 ? "high" : percent > 20 ? "medium" : "low"
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {variant === "hero" && (
        <div className="life-numbers">
          {character.life}/{character.maxLife}
        </div>
      )}
    </div>
  );
}
