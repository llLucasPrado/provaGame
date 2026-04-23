"use client";
import BattleScreen from "./components/BattleScreen";
import useGameManager from "./hooks/gameManager";
import "./style.css";

export default function Home() {
  const {
    hero,
    enemy,
    moves,
    message,
    menu,
    selectedMove,
    battleEnded,
    handleMainAction,
    handleMove,
    setSelectedMove,
    restartGame,
  } = useGameManager();

  return (
    <main className="page">
      <BattleScreen
        hero={hero}
        enemy={enemy}
        moves={moves}
        message={message}
        menu={menu}
        selectedMove={selectedMove}
        battleEnded={battleEnded}
        onMainAction={handleMainAction}
        onMoveSelect={handleMove}
        onMoveHover={setSelectedMove}
        onRestart={restartGame}
      />
    </main>
  );
}
