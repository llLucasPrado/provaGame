import StatusBox from "./StatusBox";
import BattleMenu from "./BattleMenu";
import FightMenu from "./FightMenu";
import SpriteSlot from "./SpriteSlot";
import MoveInfoBox from "./MoveInfoBox";

export default function BattleScreen({
  hero,
  enemy,
  message,
  menu,
  moves,
  selectedMove,
  battleEnded,
  onMainAction,
  onMoveSelect,
  onMoveHover,
  onRestart,
}) {
  return (
    <div className="battle-screen">
      <div className="battle-arena">
        <div className="enemy-area">
          <StatusBox character={enemy} variant="enemy" />
          <div className="enemy-sprite-wrapper">
            <SpriteSlot image={enemy.image} alt={enemy.name} variant="enemy" />
          </div>
        </div>

        <div className="hero-area">
          <div className="hero-sprite-wrapper">
            <SpriteSlot image={hero.image} alt={hero.name} variant="hero" />
          </div>
          <StatusBox character={hero} variant="hero" />
        </div>
      </div>

      <div className="battle-bottom">
        <div className="dialog-box">
          <p>{message}</p>
        </div>

        {battleEnded ? (
          <div className="end-panel">
            <button className="restart-button" onClick={onRestart}>
              Reiniciar
            </button>
          </div>
        ) : (
          <>
            {menu === "main" && <BattleMenu onAction={onMainAction} />}
        
            {menu === "fight" && (
              <div className="fight-panel">
                <FightMenu
                  moves={moves}
                  onMoveSelect={onMoveSelect}
                  onMoveHover={onMoveHover}
                />
                <MoveInfoBox move={selectedMove} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
