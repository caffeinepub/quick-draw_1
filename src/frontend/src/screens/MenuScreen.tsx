import { motion } from "motion/react";

interface Props {
  onSettings: () => void;
  onCharacters: () => void;
  onStart: () => void;
}

export default function MenuScreen({
  onSettings,
  onCharacters,
  onStart,
}: Props) {
  return (
    <div
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{
        background:
          "linear-gradient(180deg, #4a9edd 0%, #87ceeb 40%, #d4a86a 70%, #b8843a 100%)",
      }}
    >
      {/* Desert ground */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "30%",
          background: "linear-gradient(180deg, #d4a852 0%, #b8843a 100%)",
        }}
      />

      {/* Distant hills */}
      <svg
        aria-hidden="true"
        className="absolute"
        style={{
          bottom: "28%",
          left: 0,
          right: 0,
          width: "100%",
          height: "120px",
        }}
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <title>Desert hills</title>
        <path
          d="M0,120 C100,40 250,80 400,120 C550,160 650,20 800,120 C900,80 1050,60 1200,120 Z"
          fill="#c97a40"
        />
      </svg>

      {/* Static cacti */}
      <svg
        aria-hidden="true"
        className="absolute"
        style={{ bottom: "28%", left: "8%", width: "60px", height: "100px" }}
        viewBox="0 0 60 100"
      >
        <title>Cactus</title>
        <rect x="22" y="20" width="16" height="80" fill="#2d7a2d" />
        <rect x="4" y="45" width="18" height="10" fill="#2d7a2d" />
        <rect x="4" y="28" width="10" height="28" fill="#2d7a2d" />
        <rect x="38" y="38" width="18" height="10" fill="#2d7a2d" />
        <rect x="48" y="22" width="10" height="26" fill="#2d7a2d" />
      </svg>
      <svg
        aria-hidden="true"
        className="absolute"
        style={{ bottom: "28%", right: "10%", width: "50px", height: "85px" }}
        viewBox="0 0 50 85"
      >
        <title>Cactus</title>
        <rect x="17" y="15" width="14" height="70" fill="#2d7a2d" />
        <rect x="0" y="38" width="17" height="9" fill="#2d7a2d" />
        <rect x="0" y="22" width="9" height="25" fill="#2d7a2d" />
        <rect x="31" y="44" width="17" height="9" fill="#2d7a2d" />
        <rect x="40" y="28" width="9" height="25" fill="#2d7a2d" />
      </svg>

      {/* Title */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mb-12 text-center"
      >
        <h1
          className="text-8xl md:text-9xl font-western text-glow-yellow animate-flicker"
          style={{ color: "#FFFF00", letterSpacing: "0.05em" }}
        >
          QUICK
        </h1>
        <h1
          className="text-8xl md:text-9xl font-western text-glow-yellow animate-flicker"
          style={{
            color: "#FFFF00",
            letterSpacing: "0.05em",
            marginTop: "-0.2em",
          }}
        >
          DRAW
        </h1>
        <p className="text-sand text-xl font-western mt-2 opacity-80 tracking-widest">
          ✦ A 2-PLAYER WESTERN SHOWDOWN ✦
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative z-10 flex flex-col gap-5 items-center w-full max-w-sm px-6"
      >
        <button
          type="button"
          data-ocid="menu.characters.button"
          onClick={onCharacters}
          className="btn-western w-full py-4 text-2xl"
          style={{
            color: "#D4A852",
            borderColor: "#D4A852",
            background: "rgba(26,8,0,0.85)",
          }}
        >
          🤠 CHARACTERS
        </button>

        <button
          type="button"
          data-ocid="menu.settings.button"
          onClick={onSettings}
          className="btn-western w-full py-4 text-2xl"
          style={{
            color: "#D4A852",
            borderColor: "#D4A852",
            background: "rgba(26,8,0,0.85)",
          }}
        >
          ⚙️ SETTINGS
        </button>

        <button
          type="button"
          data-ocid="menu.start.button"
          onClick={onStart}
          className="btn-western w-full py-5 text-3xl"
          style={{
            color: "#FFFF00",
            borderColor: "#FFFF00",
            background: "rgba(26,8,0,0.9)",
            boxShadow: "0 0 20px rgba(255,255,0,0.3)",
          }}
        >
          🔫 START
        </button>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 z-10 text-center"
      >
        <p
          className="text-xs"
          style={{ color: "rgba(212,168,82,0.5)", fontFamily: "sans-serif" }}
        >
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "rgba(212,168,82,0.7)" }}
          >
            caffeine.ai
          </a>
        </p>
      </motion.div>
    </div>
  );
}
