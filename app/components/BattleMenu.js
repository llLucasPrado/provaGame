export default function BattleMenu({ onAction }) {
  return (
    <div className="menu-box">
      <button onClick={() => onAction("fight")}>Lutar</button>
      <button onClick={() => onAction("bag")}>Bolsa</button>
      <button onClick={() => onAction("pokemon")}>Pokémon</button>
      <button onClick={() => onAction("run")}>Correr</button>
    </div>
  );
}