# Quick Draw

## Current State
Blank project — empty Motoko actor, no frontend files.

## Requested Changes (Diff)

### Add
- Full 2-player western showdown game built entirely in React + Canvas
- Menu screen with 3 options: Settings, Characters, Start
- Settings screen: gun/bullet color pickers, barrel bullet count (1-6), secret code inputs (P1: 7785, P2: 1273) at the bottom
- Characters screen: Samurai, Gambler, Hunter — each with portrait and ability description; player 1 picks from left, player 2 picks from right
- Gameplay:
  - Desert background (sand, cacti, animated rolling tumbleweed)
  - 3–7 second random countdown then "FIRE!"
  - Player 1 on left, Player 2 on right
  - P1 shoots with Spacebar (1 in 6 hit chance), W key = special ability
  - P2 shoots with Down Arrow (1 in 6 hit chance), Up Arrow = special ability
  - Neon yellow bullet projectile flies across screen on hit
  - First bullet to reach the opponent wins
  - Win screen with winner text + Reset button back to menu
- Character abilities:
  - Samurai: 20% chance to block incoming shot
  - Gambler: 2 bullets loaded → 1 in 3 hit chance
  - Hunter: guaranteed knife throw (1 in 1 hit)
- Secret code unlocks (P1: 7785, P2: 1273) in Settings — can unlock Phantom character bonus

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Write all game logic and UI in a single-page React app (no backend needed beyond empty actor)
2. Use Canvas for gameplay scene (desert background, animated tumbleweed, characters, bullet)
3. Use React state + refs for game state machine (menu → character select → countdown → playing → winner)
4. Settings stored in React context/state, passed to game
5. Character selection screen shows all 3 characters with abilities
6. Countdown uses setTimeout with random 3-7s duration, then triggers FIRE state
7. Key listeners on window for Spacebar/W (P1) and ArrowDown/ArrowUp (P2)
8. Bullet collision detection: bullet x-position reaches opponent x-position
9. Win screen overlay with reset
