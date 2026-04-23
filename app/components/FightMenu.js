export default function FightMenu({ moves, onMoveSelect, onMoveHover }) {
  return (
    <div className="menu-box">
      {moves.map((move) => (
        <button
          key={move.id}
          onClick={() => onMoveSelect(move.id)}
          onMouseEnter={() => onMoveHover(move)}
        >
          {move.name}
        </button>
      ))}
    </div>
  );
}
