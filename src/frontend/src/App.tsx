import { useState } from "react";
import CharactersScreen from "./screens/CharactersScreen";
import GameScreen from "./screens/GameScreen";
import MenuScreen from "./screens/MenuScreen";
import SettingsScreen from "./screens/SettingsScreen";
import {
  type CharacterType,
  DEFAULT_SETTINGS,
  type GameSettings,
  type Screen,
} from "./types";

export default function App() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [p1Character, setP1Character] = useState<CharacterType>("samurai");
  const [p2Character, setP2Character] = useState<CharacterType>("gambler");

  const handleReset = () => {
    setScreen("menu");
  };

  if (screen === "menu") {
    return (
      <MenuScreen
        onSettings={() => setScreen("settings")}
        onCharacters={() => setScreen("characters")}
        onStart={() => setScreen("game")}
      />
    );
  }

  if (screen === "settings") {
    return (
      <SettingsScreen
        settings={settings}
        onSave={(s) => {
          setSettings(s);
          setScreen("menu");
        }}
        onBack={() => setScreen("menu")}
      />
    );
  }

  if (screen === "characters") {
    return (
      <CharactersScreen
        p1Character={p1Character}
        p2Character={p2Character}
        onSelectP1={setP1Character}
        onSelectP2={setP2Character}
        onBack={() => setScreen("menu")}
      />
    );
  }

  return (
    <GameScreen
      key={Date.now()}
      p1Character={p1Character}
      p2Character={p2Character}
      settings={settings}
      onReset={handleReset}
    />
  );
}
