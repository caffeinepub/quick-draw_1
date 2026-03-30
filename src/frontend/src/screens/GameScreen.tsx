import { useEffect, useRef, useState } from "react";
import type { CharacterType, GameSettings } from "../types";

interface Props {
  p1Character: CharacterType;
  p2Character: CharacterType;
  settings: GameSettings;
  onReset: () => void;
}

interface Bullet {
  id: number;
  x: number;
  y: number;
  vx: number;
  ownedBy: 1 | 2;
  isKnife: boolean;
  rotation: number;
}

interface FloatingText {
  id: number;
  text: string;
  x: number;
  y: number;
  timer: number;
  maxTimer: number;
  color: string;
}

interface GameRef {
  phase: "countdown" | "playing" | "winner";
  countdownValue: number;
  countdownTimer: number;
  winner: 1 | 2 | null;
  bullets: Bullet[];
  bulletIdCounter: number;
  floatingTexts: FloatingText[];
  floatIdCounter: number;
  p1Guard: boolean;
  p2Guard: boolean;
  p1GamblerBoost: boolean;
  p2GamblerBoost: boolean;
  tumbleweedX: number;
  tumbleweedRot: number;
  lastTime: number;
  animId: number;
}

export default function GameScreen({
  p1Character,
  p2Character,
  settings,
  onReset,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const winnerRef = useRef<1 | 2 | null>(null);
  const [winner, setWinner] = useState<1 | 2 | null>(null);

  const gs = useRef<GameRef>({
    phase: "countdown",
    countdownValue: Math.floor(Math.random() * 5) + 3,
    countdownTimer: 1000,
    winner: null,
    bullets: [],
    bulletIdCounter: 0,
    floatingTexts: [],
    floatIdCounter: 0,
    p1Guard: false,
    p2Guard: false,
    p1GamblerBoost: false,
    p2GamblerBoost: false,
    tumbleweedX: 0,
    tumbleweedRot: 0,
    lastTime: 0,
    animId: 0,
  });

  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const p1Ref = useRef(p1Character);
  const p2Ref = useRef(p2Character);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gs.current.tumbleweedX = canvas.width + 80;
    };
    resize();
    window.addEventListener("resize", resize);

    function drawCactus(
      ctx: CanvasRenderingContext2D,
      x: number,
      groundY: number,
      scale: number,
    ) {
      const sc = scale;
      ctx.fillStyle = "#2d7a2d";
      ctx.fillRect(x - 9 * sc, groundY - 90 * sc, 18 * sc, 90 * sc);
      ctx.fillRect(x - 32 * sc, groundY - 60 * sc, 24 * sc, 11 * sc);
      ctx.fillRect(x - 32 * sc, groundY - 82 * sc, 11 * sc, 28 * sc);
      ctx.fillRect(x + 8 * sc, groundY - 50 * sc, 24 * sc, 11 * sc);
      ctx.fillRect(x + 20 * sc, groundY - 70 * sc, 11 * sc, 26 * sc);
    }

    function drawTumbleweed(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      r: number,
      rot: number,
    ) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = "#8B5E3C";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#A0724B";
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
        ctx.stroke();
      }
      ctx.strokeStyle = "#7a4f30";
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(r * 0.3 * Math.cos(a + 0.5), r * 0.3 * Math.sin(a + 0.5));
        ctx.lineTo(r * 0.85 * Math.cos(a + 1.4), r * 0.85 * Math.sin(a + 1.4));
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawCharacter(
      ctx: CanvasRenderingContext2D,
      cx: number,
      groundY: number,
      type: CharacterType,
      facing: "right" | "left",
      gunColor: string,
      guardActive: boolean,
    ) {
      const d = facing === "right" ? 1 : -1;
      const footY = groundY;
      const hipY = groundY - 55;
      const torsoTopY = groundY - 92;
      const headY = groundY - 108;
      const bodyColor = "#0d0600";

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.beginPath();
      ctx.ellipse(cx, groundY, 24, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = bodyColor;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(cx, hipY);
      ctx.lineTo(cx - 13 * d, footY);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, hipY);
      ctx.lineTo(cx + 10 * d, footY);
      ctx.stroke();

      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(cx, hipY);
      ctx.lineTo(cx, torsoTopY);
      ctx.stroke();

      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.arc(cx, headY, 13, 0, Math.PI * 2);
      ctx.fill();

      if (type === "samurai") {
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.moveTo(cx - 26, headY + 4);
        ctx.lineTo(cx, headY - 32);
        ctx.lineTo(cx + 26, headY + 4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#3a3a3a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 26, headY + 4);
        ctx.lineTo(cx + 26, headY + 4);
        ctx.stroke();
        ctx.strokeStyle = gunColor;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx + 12 * d, torsoTopY + 3);
        ctx.lineTo(cx + 22 * d, torsoTopY - 12);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx + 22 * d, torsoTopY - 12);
        ctx.lineTo(cx + 48 * d, torsoTopY - 46);
        ctx.stroke();
        ctx.lineWidth = 6;
        ctx.strokeStyle = "#aaa";
        ctx.beginPath();
        ctx.moveTo(cx + 20 * d, torsoTopY - 10);
        ctx.lineTo(cx + 25 * d, torsoTopY - 16);
        ctx.stroke();
        ctx.strokeStyle = bodyColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx - 12 * d, torsoTopY + 3);
        ctx.lineTo(cx - 22 * d, hipY + 8);
        ctx.stroke();
      } else if (type === "gambler") {
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.ellipse(cx, headY - 13, 25, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(cx - 13, headY - 26, 26, 14);
        ctx.strokeStyle = bodyColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx + 10 * d, torsoTopY + 3);
        ctx.lineTo(cx + 28 * d, torsoTopY + 8);
        ctx.stroke();
        ctx.strokeStyle = gunColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx + 28 * d, torsoTopY + 8);
        ctx.lineTo(cx + 46 * d, torsoTopY + 8);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx + 38 * d, torsoTopY + 8);
        ctx.lineTo(cx + 46 * d, torsoTopY + 3);
        ctx.stroke();
        ctx.strokeStyle = "#888";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx + 33 * d, torsoTopY + 8, 5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = bodyColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx - 10 * d, torsoTopY + 3);
        ctx.lineTo(cx - 20 * d, hipY + 10);
        ctx.stroke();
      } else {
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.ellipse(cx, headY - 10, 20, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, headY - 20, 12, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = "#8B4513";
        ctx.lineWidth = 4;
        const bowX = cx + 30 * d;
        ctx.beginPath();
        if (facing === "right") {
          ctx.arc(bowX, torsoTopY - 10, 24, -0.9, 0.9);
        } else {
          ctx.arc(bowX, torsoTopY - 10, 24, Math.PI - 0.9, Math.PI + 0.9);
        }
        ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,200,0.6)";
        ctx.lineWidth = 1;
        const bsy = torsoTopY - 10;
        ctx.beginPath();
        ctx.moveTo(bowX + 24 * Math.cos(-0.9) * d, bsy + 24 * Math.sin(-0.9));
        ctx.lineTo(cx + 14 * d, bsy);
        ctx.lineTo(bowX + 24 * Math.cos(0.9) * d, bsy + 24 * Math.sin(0.9));
        ctx.stroke();
        ctx.strokeStyle = gunColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx + 10 * d, torsoTopY - 10);
        ctx.lineTo(cx + 42 * d, torsoTopY - 10);
        ctx.stroke();
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx + 42 * d, torsoTopY - 10);
        ctx.lineTo(cx + 35 * d, torsoTopY - 16);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + 42 * d, torsoTopY - 10);
        ctx.lineTo(cx + 35 * d, torsoTopY - 4);
        ctx.stroke();
        ctx.strokeStyle = bodyColor;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx + 12 * d, torsoTopY + 3);
        ctx.lineTo(cx + 22 * d, torsoTopY - 10);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 12 * d, torsoTopY + 3);
        ctx.lineTo(cx - 20 * d, hipY + 8);
        ctx.stroke();
      }

      if (guardActive) {
        ctx.strokeStyle = "rgba(0,255,255,0.8)";
        ctx.lineWidth = 2.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(cx, headY - 5, 38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "rgba(0,255,255,0.06)";
        ctx.beginPath();
        ctx.arc(cx, headY - 5, 38, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawBullet(
      ctx: CanvasRenderingContext2D,
      bullet: Bullet,
      s: GameSettings,
    ) {
      ctx.save();
      ctx.translate(bullet.x, bullet.y);
      if (bullet.isKnife) {
        ctx.rotate(bullet.rotation);
        ctx.fillStyle = "#FFD700";
        ctx.strokeStyle = "#FF6600";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.lineTo(16, 0);
        ctx.lineTo(0, 3);
        ctx.lineTo(-6, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        const color = bullet.ownedBy === 1 ? s.p1BulletColor : s.p2BulletColor;
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(0, 0, 13, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        const trailDir = bullet.vx > 0 ? -1 : 1;
        const grad = ctx.createLinearGradient(trailDir * 30, 0, 0, 0);
        grad.addColorStop(0, "rgba(255,255,0,0)");
        grad.addColorStop(1, `${color}88`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(trailDir * 15, 0, 25, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawBackground(
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
    ) {
      const groundY = h * 0.75;
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, "#3a7bc8");
      sky.addColorStop(0.5, "#87ceeb");
      sky.addColorStop(1, "#d4a86a");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, groundY);
      ctx.fillStyle = "#c97a40";
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.bezierCurveTo(
        w * 0.2,
        groundY - 90,
        w * 0.35,
        groundY - 60,
        w * 0.5,
        groundY - 10,
      );
      ctx.bezierCurveTo(
        w * 0.65,
        groundY - 110,
        w * 0.8,
        groundY - 75,
        w,
        groundY - 15,
      );
      ctx.lineTo(w, groundY);
      ctx.closePath();
      ctx.fill();
      const ground = ctx.createLinearGradient(0, groundY, 0, h);
      ground.addColorStop(0, "#d4a852");
      ground.addColorStop(0.4, "#c49040");
      ground.addColorStop(1, "#a07030");
      ctx.fillStyle = ground;
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.strokeStyle = "rgba(160,112,48,0.5)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 8; i++) {
        const ly = groundY + (h - groundY) * (i / 8) * 0.5 + 15;
        ctx.beginPath();
        ctx.moveTo(0, ly);
        ctx.lineTo(w, ly);
        ctx.stroke();
      }
      ctx.strokeStyle = "#8b5e2a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();
    }

    function drawScene(
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      s: GameSettings,
      g: GameRef,
    ) {
      const groundY = h * 0.75;
      const p1X = w * 0.15;
      const p2X = w * 0.85;
      drawBackground(ctx, w, h);
      drawCactus(ctx, w * 0.32, groundY, 0.85);
      drawCactus(ctx, w * 0.5, groundY, 1.1);
      drawCactus(ctx, w * 0.68, groundY, 0.78);
      drawTumbleweed(ctx, g.tumbleweedX, groundY - 22, 22, g.tumbleweedRot);
      drawCharacter(
        ctx,
        p1X,
        groundY,
        p1Ref.current,
        "right",
        s.p1GunColor,
        g.p1Guard,
      );
      drawCharacter(
        ctx,
        p2X,
        groundY,
        p2Ref.current,
        "left",
        s.p2GunColor,
        g.p2Guard,
      );
      ctx.font = "bold 14px 'Rye', serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255,255,200,0.7)";
      ctx.fillText(`P1 - ${p1Ref.current.toUpperCase()}`, p1X, groundY + 22);
      ctx.fillText(`P2 - ${p2Ref.current.toUpperCase()}`, p2X, groundY + 22);
      if (g.p1GamblerBoost && p1Ref.current === "gambler") {
        ctx.fillStyle = "#ffaa00";
        ctx.font = "12px 'Rye', serif";
        ctx.fillText("[2x LOADED]", p1X, groundY - 160);
      }
      if (g.p2GamblerBoost && p2Ref.current === "gambler") {
        ctx.fillStyle = "#ffaa00";
        ctx.font = "12px 'Rye', serif";
        ctx.fillText("[2x LOADED]", p2X, groundY - 160);
      }
      for (const bullet of g.bullets) drawBullet(ctx, bullet, s);
      for (const ft of g.floatingTexts) {
        const alpha = Math.min(1, ft.timer / (ft.maxTimer * 0.4));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = ft.color;
        ctx.shadowColor = ft.color;
        ctx.shadowBlur = 10;
        ctx.font = "bold 26px 'Rye', serif";
        ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
    }

    function drawCountdownOverlay(
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      g: GameRef,
    ) {
      ctx.fillStyle = "rgba(0,0,0,0.38)";
      ctx.fillRect(0, 0, w, h);
      if (g.countdownValue === 0) {
        ctx.fillStyle = "#FFFF00";
        ctx.shadowColor = "#FFFF00";
        ctx.shadowBlur = 50;
        ctx.font = "bold 160px 'Rye', serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("FIRE!", w / 2, h / 2);
        ctx.shadowBlur = 0;
        ctx.textBaseline = "alphabetic";
      } else {
        ctx.fillStyle = "#D4A852";
        ctx.shadowColor = "#D4A852";
        ctx.shadowBlur = 35;
        ctx.font = "bold 220px 'Rye', serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(g.countdownValue), w / 2, h / 2);
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(212,168,82,0.6)";
        ctx.font = "28px 'Rye', serif";
        ctx.fillText("DRAW YOUR WEAPON", w / 2, h / 2 + 130);
        ctx.textBaseline = "alphabetic";
      }
    }

    function spawnBullet(
      owner: 1 | 2,
      isKnife: boolean,
      bx: number,
      by: number,
    ) {
      gs.current.bullets.push({
        id: gs.current.bulletIdCounter++,
        x: bx,
        y: by,
        vx: owner === 1 ? 820 : -820,
        ownedBy: owner,
        isKnife,
        rotation: 0,
      });
    }

    function addFloatingText(
      text: string,
      fx: number,
      fy: number,
      color: string,
    ) {
      gs.current.floatingTexts.push({
        id: gs.current.floatIdCounter++,
        text,
        x: fx,
        y: fy,
        timer: 1400,
        maxTimer: 1400,
        color,
      });
    }

    function handleSpecial(player: 1 | 2, px: number, groundY: number) {
      const char = player === 1 ? p1Ref.current : p2Ref.current;
      const g = gs.current;
      if (char === "samurai") {
        if (player === 1) g.p1Guard = true;
        else g.p2Guard = true;
        addFloatingText("⚔️ GUARD!", px, groundY - 140, "#00ffff");
      } else if (char === "gambler") {
        if (player === 1) g.p1GamblerBoost = true;
        else g.p2GamblerBoost = true;
        addFloatingText("🎰 DOUBLE LOAD!", px, groundY - 140, "#ffaa00");
      } else if (char === "hunter") {
        const bulletX = player === 1 ? px + 42 : px - 42;
        spawnBullet(player, true, bulletX, groundY - 80);
        addFloatingText("🏹 KNIFE THROW!", px, groundY - 140, "#ff6600");
      }
    }

    function update(dt: number) {
      const g = gs.current;
      const cvs = canvasRef.current;
      if (!cvs) return;
      const h = cvs.height;
      const w = cvs.width;
      const groundY = h * 0.75;
      const p1X = w * 0.15;
      const p2X = w * 0.85;

      g.tumbleweedX -= (65 * dt) / 1000;
      g.tumbleweedRot += (2.5 * dt) / 1000;
      if (g.tumbleweedX < -90) g.tumbleweedX = w + 90;

      g.floatingTexts = g.floatingTexts.filter((ft) => {
        ft.timer -= dt;
        ft.y -= (28 * dt) / 1000;
        return ft.timer > 0;
      });

      if (g.phase === "countdown") {
        g.countdownTimer -= dt;
        if (g.countdownTimer <= 0) {
          if (g.countdownValue > 1) {
            g.countdownValue--;
            g.countdownTimer = 1000;
          } else if (g.countdownValue === 1) {
            g.countdownValue = 0;
            g.countdownTimer = 650;
          } else {
            g.phase = "playing";
          }
        }
      } else if (g.phase === "playing") {
        const toRemove: number[] = [];
        for (const bullet of g.bullets) {
          bullet.x += (bullet.vx * dt) / 1000;
          if (bullet.isKnife) bullet.rotation += (12 * dt) / 1000;
          if (bullet.ownedBy === 1 && bullet.x >= p2X - 35) {
            if (!bullet.isKnife && p2Ref.current === "samurai" && g.p2Guard) {
              g.p2Guard = false;
              if (Math.random() < 0.2) {
                addFloatingText("BLOCKED!", p2X, groundY - 145, "#00ffff");
                toRemove.push(bullet.id);
                continue;
              }
            }
            g.phase = "winner";
            g.winner = 1;
            winnerRef.current = 1;
            setWinner(1);
            return;
          }
          if (bullet.ownedBy === 2 && bullet.x <= p1X + 35) {
            if (!bullet.isKnife && p1Ref.current === "samurai" && g.p1Guard) {
              g.p1Guard = false;
              if (Math.random() < 0.2) {
                addFloatingText("BLOCKED!", p1X, groundY - 145, "#00ffff");
                toRemove.push(bullet.id);
                continue;
              }
            }
            g.phase = "winner";
            g.winner = 2;
            winnerRef.current = 2;
            setWinner(2);
            return;
          }
          if (bullet.x < -120 || bullet.x > w + 120) toRemove.push(bullet.id);
        }
        g.bullets = g.bullets.filter((b) => !toRemove.includes(b.id));
      }
    }

    function draw() {
      const cvs = canvasRef.current;
      if (!cvs) return;
      const ctx = cvs.getContext("2d");
      if (!ctx) return;
      const g = gs.current;
      const w = cvs.width;
      const h = cvs.height;
      const s = settingsRef.current;
      ctx.clearRect(0, 0, w, h);
      drawScene(ctx, w, h, s, g);
      if (g.phase === "countdown") drawCountdownOverlay(ctx, w, h, g);
    }

    const loop = (ts: number) => {
      const dt = gs.current.lastTime ? ts - gs.current.lastTime : 16;
      gs.current.lastTime = ts;
      update(Math.min(dt, 100));
      draw();
      gs.current.animId = requestAnimationFrame(loop);
    };
    gs.current.animId = requestAnimationFrame(loop);

    const onKeyDown = (e: KeyboardEvent) => {
      const g = gs.current;
      const s = settingsRef.current;
      const cvs = canvasRef.current;
      if (["Space", "ArrowDown", "ArrowUp"].includes(e.code))
        e.preventDefault();
      if (g.phase !== "playing" || !cvs) return;
      const groundY = cvs.height * 0.75;
      const p1X = cvs.width * 0.15;
      const p2X = cvs.width * 0.85;

      if (e.code === "Space" && !e.repeat) {
        let chance = 1 / s.barrelCount;
        if (p1Ref.current === "gambler" && g.p1GamblerBoost) {
          chance = 2 / s.barrelCount;
          g.p1GamblerBoost = false;
        }
        if (Math.random() < chance) {
          const bx =
            p1X +
            (p1Ref.current === "gambler"
              ? 46
              : p1Ref.current === "samurai"
                ? 20
                : 42);
          spawnBullet(1, false, bx, groundY - 90);
        } else {
          addFloatingText(
            "CLICK!",
            p1X,
            groundY - 140,
            "rgba(255,100,100,0.9)",
          );
        }
      }
      if (e.code === "KeyW" && !e.repeat) handleSpecial(1, p1X, groundY);
      if (e.code === "ArrowDown" && !e.repeat) {
        let chance = 1 / s.barrelCount;
        if (p2Ref.current === "gambler" && g.p2GamblerBoost) {
          chance = 2 / s.barrelCount;
          g.p2GamblerBoost = false;
        }
        if (Math.random() < chance) {
          const bx =
            p2X -
            (p2Ref.current === "gambler"
              ? 46
              : p2Ref.current === "samurai"
                ? 20
                : 42);
          spawnBullet(2, false, bx, groundY - 90);
        } else {
          addFloatingText(
            "CLICK!",
            p2X,
            groundY - 140,
            "rgba(255,100,100,0.9)",
          );
        }
      }
      if (e.code === "ArrowUp" && !e.repeat) handleSpecial(2, p2X, groundY);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(gs.current.animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0" />

      {!winner && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-between px-5 pointer-events-none z-10">
          <div
            className="text-sm px-4 py-2 rounded"
            style={{
              background: "rgba(0,0,0,0.65)",
              border: "1px solid rgba(212,168,82,0.5)",
              fontFamily: "'Rye', serif",
              color: "#D4A852",
            }}
          >
            <span style={{ color: "#FFFF00" }}>
              P1 {p1Character.toUpperCase()}
            </span>{" "}
            · SPACE=Shoot · W=Special
          </div>
          <div
            className="text-sm px-4 py-2 rounded"
            style={{
              background: "rgba(0,0,0,0.65)",
              border: "1px solid rgba(212,168,82,0.5)",
              fontFamily: "'Rye', serif",
              color: "#D4A852",
            }}
          >
            <span style={{ color: "#FF6600" }}>
              P2 {p2Character.toUpperCase()}
            </span>{" "}
            · ↓=Shoot · ↑=Special
          </div>
        </div>
      )}

      {winner && (
        <div
          data-ocid="game.winner.modal"
          className="absolute inset-0 flex flex-col items-center justify-center z-20"
          style={{ background: "rgba(0,0,0,0.78)" }}
        >
          <div className="text-center px-8">
            <div
              className="text-8xl mb-4"
              style={{ filter: "drop-shadow(0 0 20px rgba(255,255,0,0.8))" }}
            >
              🏆
            </div>
            <h1
              className="text-6xl md:text-8xl font-western mb-3"
              style={{
                color: "#FFFF00",
                textShadow: "0 0 40px #FFFF00, 0 0 80px #FF8800",
              }}
            >
              PLAYER {winner} WINS!
            </h1>
            <p
              className="text-3xl mb-2 font-western"
              style={{ color: "#D4A852" }}
            >
              {(winner === 1 ? p1Character : p2Character).toUpperCase()} CLAIMS
              VICTORY
            </p>
            <p
              className="text-lg mb-10"
              style={{
                color: "rgba(212,168,82,0.55)",
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
              }}
            >
              The dust settles. Only one gunslinger remains standing.
            </p>
            <button
              type="button"
              data-ocid="game.reset.button"
              onClick={onReset}
              className="btn-western px-12 py-5 text-2xl"
              style={{
                color: "#FFFF00",
                borderColor: "#FFFF00",
                background: "rgba(26,8,0,0.95)",
                boxShadow: "0 0 30px rgba(255,255,0,0.25)",
              }}
            >
              🔄 PLAY AGAIN
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
