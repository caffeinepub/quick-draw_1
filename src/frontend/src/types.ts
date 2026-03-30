export type CharacterType = "samurai" | "gambler" | "hunter";
export type Screen = "menu" | "settings" | "characters" | "game";

export interface GameSettings {
  p1GunColor: string;
  p2GunColor: string;
  p1BulletColor: string;
  p2BulletColor: string;
  barrelCount: number;
  p1Code: string;
  p2Code: string;
  codesAccepted: boolean;
}

export const DEFAULT_SETTINGS: GameSettings = {
  p1GunColor: "#8B4513",
  p2GunColor: "#2d5016",
  p1BulletColor: "#FFFF00",
  p2BulletColor: "#FFFF00",
  barrelCount: 6,
  p1Code: "",
  p2Code: "",
  codesAccepted: false,
};

export interface CharacterInfo {
  type: CharacterType;
  name: string;
  emoji: string;
  description: string;
  ability: string;
  abilityKey: string;
  flavorText: string;
}

export const CHARACTERS: CharacterInfo[] = [
  {
    type: "samurai",
    name: "The Samurai",
    emoji: "⚔️",
    description: "A wandering warrior who has mastered the art of the blade.",
    ability: "20% chance to BLOCK an incoming shot",
    abilityKey: "W / ↑",
    flavorText: "Honor above all — even in the dust of the West.",
  },
  {
    type: "gambler",
    name: "The Gambler",
    emoji: "🤠",
    description: "A sharp-eyed cowboy who never folds under pressure.",
    ability: "Loads 2 bullets — next shot hits 1/3 of the time",
    abilityKey: "W / ↑",
    flavorText: "Luck is just skill in disguise, partner.",
  },
  {
    type: "hunter",
    name: "The Hunter",
    emoji: "🏹",
    description: "A seasoned ranger with deadly aim in any terrain.",
    ability: "Throws a GUARANTEED knife — always hits, no block possible",
    abilityKey: "W / ↑",
    flavorText: "I never miss. Not once. Not ever.",
  },
];
