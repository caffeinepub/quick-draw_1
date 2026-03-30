import { motion } from "motion/react";
import { CHARACTERS, type CharacterType } from "../types";

interface Props {
  p1Character: CharacterType;
  p2Character: CharacterType;
  onSelectP1: (c: CharacterType) => void;
  onSelectP2: (c: CharacterType) => void;
  onBack: () => void;
}

const CHAR_EMOJI: Record<CharacterType, string> = {
  samurai: "⚔️",
  gambler: "🤠",
  hunter: "🏹",
};

const CHAR_BG: Record<CharacterType, string> = {
  samurai: "linear-gradient(135deg, #1a1a3e 0%, #0d0d2e 100%)",
  gambler: "linear-gradient(135deg, #2e1a0d 0%, #1a0d05 100%)",
  hunter: "linear-gradient(135deg, #0d1e0d 0%, #091409 100%)",
};

const CHAR_ACCENT: Record<CharacterType, string> = {
  samurai: "#6699ff",
  gambler: "#D4A852",
  hunter: "#66bb66",
};

export default function CharactersScreen({
  p1Character,
  p2Character,
  onSelectP1,
  onSelectP2,
  onBack,
}: Props) {
  return (
    <div
      className="min-h-screen flex flex-col items-center py-8 px-4"
      style={{
        background:
          "linear-gradient(180deg, #1a0800 0%, #2a1200 50%, #1a0800 100%)",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-western mb-2"
        style={{ color: "#D4A852" }}
      >
        🤠 CHARACTERS
      </motion.h1>
      <p
        className="mb-8 text-sm tracking-widest"
        style={{ color: "rgba(212,168,82,0.5)", fontFamily: "sans-serif" }}
      >
        SELECT YOUR FIGHTER
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-8">
        {CHARACTERS.map((char, i) => {
          const isP1 = p1Character === char.type;
          const isP2 = p2Character === char.type;
          return (
            <motion.div
              key={char.type}
              data-ocid={`characters.card.${i + 1}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="relative flex flex-col rounded overflow-hidden"
              style={{
                background: CHAR_BG[char.type],
                border: `2px solid ${CHAR_ACCENT[char.type]}`,
                boxShadow:
                  isP1 || isP2
                    ? `0 0 25px ${CHAR_ACCENT[char.type]}80, inset 0 0 20px rgba(0,0,0,0.5)`
                    : "inset 0 0 20px rgba(0,0,0,0.5)",
              }}
            >
              {/* Player badges */}
              <div className="absolute top-2 right-2 flex gap-1">
                {isP1 && (
                  <span
                    className="px-2 py-1 text-xs font-western rounded"
                    style={{ background: "#FFFF00", color: "#1a0800" }}
                  >
                    P1
                  </span>
                )}
                {isP2 && (
                  <span
                    className="px-2 py-1 text-xs font-western rounded"
                    style={{ background: "#FF6600", color: "#1a0800" }}
                  >
                    P2
                  </span>
                )}
              </div>

              {/* Character art */}
              <div
                className="flex items-center justify-center py-8 text-8xl"
                style={{ minHeight: "160px" }}
              >
                {CHAR_EMOJI[char.type]}
              </div>

              {/* Info */}
              <div className="p-5 flex-1">
                <h2
                  className="text-2xl font-western mb-1"
                  style={{ color: CHAR_ACCENT[char.type] }}
                >
                  {char.name}
                </h2>
                <p
                  className="text-sm mb-3"
                  style={{
                    color: "rgba(212,168,82,0.7)",
                    fontFamily: "sans-serif",
                  }}
                >
                  {char.description}
                </p>
                <div
                  className="border rounded p-3 mb-3"
                  style={{
                    borderColor: `${CHAR_ACCENT[char.type]}40`,
                    background: "rgba(0,0,0,0.3)",
                  }}
                >
                  <p
                    className="text-xs font-western mb-1"
                    style={{ color: CHAR_ACCENT[char.type] }}
                  >
                    SPECIAL [{char.abilityKey}]
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "#fff", fontFamily: "sans-serif" }}
                  >
                    {char.ability}
                  </p>
                </div>
                <p
                  className="text-xs italic"
                  style={{
                    color: "rgba(212,168,82,0.4)",
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  "{char.flavorText}"
                </p>
              </div>

              {/* Select buttons */}
              <div className="grid grid-cols-2 gap-2 p-4 pt-0">
                <button
                  type="button"
                  data-ocid={`characters.select_p1.${i + 1}`}
                  onClick={() => onSelectP1(char.type)}
                  className="btn-western py-2 text-sm"
                  style={{
                    color: isP1 ? "#1a0800" : "#FFFF00",
                    borderColor: "#FFFF00",
                    background: isP1 ? "#FFFF00" : "rgba(26,8,0,0.8)",
                  }}
                >
                  {isP1 ? "✓ P1" : "P1 Pick"}
                </button>
                <button
                  type="button"
                  data-ocid={`characters.select_p2.${i + 1}`}
                  onClick={() => onSelectP2(char.type)}
                  className="btn-western py-2 text-sm"
                  style={{
                    color: isP2 ? "#1a0800" : "#FF6600",
                    borderColor: "#FF6600",
                    background: isP2 ? "#FF6600" : "rgba(26,8,0,0.8)",
                  }}
                >
                  {isP2 ? "✓ P2" : "P2 Pick"}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button
        type="button"
        data-ocid="characters.back.button"
        onClick={onBack}
        className="btn-western px-8 py-3 text-xl"
        style={{
          color: "#D4A852",
          borderColor: "#D4A852",
          background: "rgba(26,8,0,0.8)",
        }}
      >
        ← BACK TO MENU
      </button>
    </div>
  );
}
