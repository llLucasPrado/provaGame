export default function MoveInfoBox({ move }) {
  if (!move) return null;

  return (
    <div className="move-info-box">
      <div className="move-info-line">
        <span>PP</span>
        <strong>
          {move.pp}/{move.maxPP}
        </strong>
      </div>
      <div className="move-info-line">
        <span>TYPE</span>
        <strong>{move.type.toUpperCase()}</strong>
      </div>
    </div>
  );
}
