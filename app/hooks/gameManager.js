"use client";
import { useState } from "react";

const INITIAL_HERO = {
  name: "Tyranitar",
  level: 57,
  life: 198,
  maxLife: 198,
  image: "/tyranitar.png",
};

const INITIAL_ENEMY = {
  name: "Arcanine",
  level: 55,
  life: 182,
  maxLife: 182,
  image: "/arcanine.png",
};

const INITIAL_MOVES = [
  {
    id: 1,
    name: "Stone Edge",
    pp: 5,
    maxPP: 5,
    type: "Rock",
  },
  {
    id: 2,
    name: "Earthquake",
    pp: 16,
    maxPP: 16,
    type: "Ground",
  },
  {
    id: 3,
    name: "Crunch",
    pp: 24,
    maxPP: 24,
    type: "Dark",
  },
  {
    id: 4,
    name: "Iron Tail",
    pp: 24,
    maxPP: 24,
    type: "Steel",
  },
];

export default function useGameManager() {
  const [hero, setHero] = useState(INITIAL_HERO);
  const [enemy, setEnemy] = useState(INITIAL_ENEMY);
  const [moves, setMoves] = useState(INITIAL_MOVES);

  const [message, setMessage] = useState(
    `O que ${INITIAL_HERO.name} vai fazer?`,
  );
  const [menu, setMenu] = useState("main"); // main | fight | end
  const [selectedMove, setSelectedMove] = useState(INITIAL_MOVES[0]);
  const [battleEnded, setBattleEnded] = useState(false);

  function resetMessage() {
    setMessage(`O que ${hero.name} vai fazer?`);
  }

  function enemyAttack(updatedHeroLife) {
    const damage = Math.floor(hero.maxLife * 0.2);

    if (updatedHeroLife <= 0) {
      setHero((prev) => ({
        ...prev,
        life: 0,
      }));
      setMessage(
        `O inimigo usou Outrage e causou ${damage} de dano. Você perdeu.`,
      );
      setBattleEnded(true);
      setMenu("end");
      return;
    }

    setHero((prev) => ({
      ...prev,
      life: updatedHeroLife,
    }));

    setMessage(`O Arcanine inimigo usou Outrage!`);
    setMenu("main");
  }

  function handleMove(moveId) {
    if (battleEnded) return;

    const move = moves.find((m) => m.id === moveId);
    if (!move || move.pp <= 0) {
      setMessage("Esse movimento não possui mais PP.");
      return;
    }

    setSelectedMove(move);

    const updatedMoves = moves.map((m) =>
      m.id === moveId ? { ...m, pp: m.pp - 1 } : m,
    );
    setMoves(updatedMoves);

    let damage = 0;
    let attackMessage = "";

    if (move.name === "Stone Edge") {
      damage = enemy.life;
      attackMessage = `${hero.name} usou Stone Edge! Foi super efetivo!`;
    } else if (move.name === "Earthquake") {
      damage = enemy.life;
      attackMessage = `${hero.name} usou Earthquake! Foi super efetivo!`;
    } else if (move.name === "Crunch") {
      damage = Math.floor(enemy.maxLife * 0.2);
      attackMessage = `${hero.name} usou Crunch!`;
    } else if (move.name === "Iron Tail") {
      damage = Math.floor(enemy.maxLife * 0.05);
      attackMessage = `${hero.name} usou Iron Tail! Foi pouco efetivo.`;
    }

    const newEnemyLife = Math.max(0, enemy.life - damage);

    setEnemy((prev) => ({
      ...prev,
      life: newEnemyLife,
    }));

    if (newEnemyLife <= 0) {
      setMessage(`${attackMessage} Você venceu!`);
      setBattleEnded(true);
      setMenu("end");
      return;
    }

    setMessage(attackMessage);
    triggerEnemyTurn(hero.life);
  }

  function handleMainAction(action) {
    if (battleEnded) return;

    if (action === "fight") {
      setMenu("fight");
      setSelectedMove(moves[0]);
      setMessage("Escolha um ataque.");
      return;
    }

    if (action === "bag") {
      const healedLife = Math.min(hero.maxLife, hero.life + 50);
    
      setHero((prev) => ({
        ...prev,
        life: healedLife,
      }));
    
      setMessage("Você usou uma Super Poção e recuperou 50 pontos de vida!");
      setMenu("main");
    
      triggerEnemyTurn(healedLife);
      return;
    }

    if (action === "pokemon") {
      setMessage("Não é possível trocar no momento.");
      setMenu("main");
      return;
    }

    if (action === "run") {
      setMessage("Não é possível fugir no momento.");
      setMenu("main");
    }
  }

  function restartGame() {
    setHero(INITIAL_HERO);
    setEnemy(INITIAL_ENEMY);
    setMoves(INITIAL_MOVES);
    setMessage(`O que ${INITIAL_HERO.name} vai fazer?`);
    setMenu("main");
    setSelectedMove(INITIAL_MOVES[0]);
    setBattleEnded(false);
  }

  function triggerEnemyTurn(currentHeroLife) {
    setTimeout(() => {
      const outrageDamage = Math.floor(INITIAL_HERO.maxLife * 0.2);
      const newHeroLife = Math.max(0, currentHeroLife - outrageDamage);
      enemyAttack(newHeroLife);
    }, 1200);
  }

  return {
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
    resetMessage,
    restartGame
  };
}
