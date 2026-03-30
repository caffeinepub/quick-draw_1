import { motion } from "motion/react";
import { useState } from "react";
import type { GameSettings } from "../types";

interface Props {
  settings: GameSettings;
  onSave: (s: GameSettings) => void;
  onBack: () => void;
}

const SWATCHES = [
  "#8B4513",
  "#2d5016",
  "#1a1a6e",
  "#6e1a1a",
  "#4a0e5e",
  "#FFFF00",
  "#FF6600",
  "#00FFFF",
  "#FF00FF",
  "#FFFFFF",
  "#000000",
  "#C0C0C0",
];

function ColorPicker({
  label,
  id,
  value,
  onChange,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sand font-western text-sm mb-2">
        {label}
      </label>
      <div className="flex items-center gap-3 flex-wrap">
        <input
          id={id}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded border-2 border-sand cursor-pointer bg-transparent"
          style={{ padding: "2px" }}
        />
        <div className="flex flex-wrap gap-2">
          {SWATCHES.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => onChange(s)}
              className="w-7 h-7 rounded border-2 transition-transform hover:scale-110"
              style={{
                background: s,
                borderColor: value === s ? "#FFFF00" : "rgba(212,168,82,0.4)",
                boxShadow: value === s ? "0 0 8px #FFFF00" : "none",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SettingsScreen({ settings, onSave, onBack }: Props) {
  const [s, setS] = useState<GameSettings>({ ...settings });
  const [codeMsg, setCodeMsg] = useState("");

  const update = (patch: Partial<GameSettings>) =>
    setS((prev) => ({ ...prev, ...patch }));

  const handleCodeCheck = (p1Code: string, p2Code: string) => {
    const accepted = p1Code === "7785" && p2Code === "1273";
    update({ p1Code, p2Code, codesAccepted: accepted });
    if (accepted) setCodeMsg("✅ Codes accepted! Phantom Gunslinger Unlocked!");
    else if (p1Code.length === 4 || p2Code.length === 4)
      setCodeMsg("❌ Invalid codes");
    else setCodeMsg("");
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start py-10 px-4"
      style={{
        background:
          "linear-gradient(180deg, #1a0800 0%, #2a1200 50%, #1a0800 100%)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <h1
          className="text-5xl font-western text-center mb-8"
          style={{ color: "#D4A852" }}
        >
          ⚙️ SETTINGS
        </h1>

        <div className="panel-western p-6 mb-6">
          <h2
            className="text-2xl font-western mb-6"
            style={{ color: "#FFFF00" }}
          >
            🔫 PLAYER 1
          </h2>
          <ColorPicker
            id="p1-gun"
            label="Gun Color"
            value={s.p1GunColor}
            onChange={(v) => update({ p1GunColor: v })}
          />
          <ColorPicker
            id="p1-bullet"
            label="Bullet Color"
            value={s.p1BulletColor}
            onChange={(v) => update({ p1BulletColor: v })}
          />
        </div>

        <div className="panel-western p-6 mb-6">
          <h2
            className="text-2xl font-western mb-6"
            style={{ color: "#FFFF00" }}
          >
            🔫 PLAYER 2
          </h2>
          <ColorPicker
            id="p2-gun"
            label="Gun Color"
            value={s.p2GunColor}
            onChange={(v) => update({ p2GunColor: v })}
          />
          <ColorPicker
            id="p2-bullet"
            label="Bullet Color"
            value={s.p2BulletColor}
            onChange={(v) => update({ p2BulletColor: v })}
          />
        </div>

        <div className="panel-western p-6 mb-6">
          <h2
            className="text-2xl font-western mb-4"
            style={{ color: "#FFFF00" }}
          >
            🎯 BARREL BULLETS: {s.barrelCount}
          </h2>
          <p
            className="text-sm mb-3"
            style={{ color: "rgba(212,168,82,0.7)", fontFamily: "sans-serif" }}
          >
            Hit chance per shot: 1 in {s.barrelCount} (
            {Math.round((1 / s.barrelCount) * 100)}%)
          </p>
          <input
            data-ocid="settings.barrel_count.input"
            type="range"
            min={1}
            max={6}
            value={s.barrelCount}
            onChange={(e) => update({ barrelCount: Number(e.target.value) })}
            className="w-full accent-yellow-400"
          />
          <div
            className="flex justify-between mt-1 text-xs"
            style={{ color: "rgba(212,168,82,0.5)", fontFamily: "sans-serif" }}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>

        {/* Secret Code Panel */}
        <div className="panel-western p-6 mb-8">
          <h2
            className="text-2xl font-western mb-2"
            style={{ color: "#D4A852" }}
          >
            🔐 SECRET CODE
          </h2>
          <p
            className="text-sm mb-5"
            style={{ color: "rgba(212,168,82,0.6)", fontFamily: "sans-serif" }}
          >
            Enter player codes to unlock hidden content
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="p1-code"
                className="block text-sm mb-1 font-western"
                style={{ color: "#D4A852" }}
              >
                Player 1 Code
              </label>
              <input
                id="p1-code"
                data-ocid="settings.p1_code.input"
                type="password"
                maxLength={4}
                value={s.p1Code}
                onChange={(e) => handleCodeCheck(e.target.value, s.p2Code)}
                placeholder="••••"
                className="w-full bg-black/60 border-2 border-sand px-3 py-2 text-center text-xl text-sand font-western tracking-widest"
                style={{ fontFamily: "monospace" }}
              />
            </div>
            <div>
              <label
                htmlFor="p2-code"
                className="block text-sm mb-1 font-western"
                style={{ color: "#D4A852" }}
              >
                Player 2 Code
              </label>
              <input
                id="p2-code"
                data-ocid="settings.p2_code.input"
                type="password"
                maxLength={4}
                value={s.p2Code}
                onChange={(e) => handleCodeCheck(s.p1Code, e.target.value)}
                placeholder="••••"
                className="w-full bg-black/60 border-2 border-sand px-3 py-2 text-center text-xl text-sand font-western tracking-widest"
                style={{ fontFamily: "monospace" }}
              />
            </div>
          </div>
          {codeMsg && (
            <p
              data-ocid="settings.code_message.success_state"
              className="mt-3 text-center text-sm"
              style={{
                color: s.codesAccepted ? "#00FF88" : "#FF4444",
                fontFamily: "sans-serif",
              }}
            >
              {codeMsg}
            </p>
          )}
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            data-ocid="settings.back.button"
            onClick={onBack}
            className="btn-western flex-1 py-3 text-lg"
            style={{
              color: "rgba(212,168,82,0.7)",
              borderColor: "rgba(212,168,82,0.4)",
              background: "rgba(26,8,0,0.8)",
            }}
          >
            ← BACK
          </button>
          <button
            type="button"
            data-ocid="settings.save.button"
            onClick={() => onSave(s)}
            className="btn-western flex-1 py-3 text-xl"
            style={{
              color: "#FFFF00",
              borderColor: "#FFFF00",
              background: "rgba(26,8,0,0.9)",
            }}
          >
            ✓ SAVE
          </button>
        </div>
      </motion.div>
    </div>
  );
}
