// WORD FORGE boot: one loop, three screens (how-to-play, play, end), and the
// deterministic ?shot= scenes the screenshots are taken from.
//   ?seed=N            fixes the word order and rack shuffles (default: random)
//   ?shot=start        the how-to-play screen
//   ?shot=play         a round in progress, first part already welded on the bench
//   ?shot=wrong        a wrong part shaking, with the forge's hint on screen
//   ?shot=end          a finished game: 7 words forged, then the sparks run out
// A staged shot paints twice and sets window.__shotReady for the screenshot.
import { createGame, currentRound, pickPart, unweldLast, weld, nextRound } from './forge.js';
import { createRenderer, SCREEN_START, SCREEN_PLAY, SCREEN_END } from './render.js';
import { createInput, ACTION_TILE, ACTION_WELD, ACTION_UNWELD, ACTION_NEW, ACTION_HOW } from './input.js';
import { playPick, playWrong, playForge, playWin, playLose } from './audio.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

let game = createGame(seed);
let screen = SCREEN_START;
let advancing = false;

const renderer = createRenderer({
  onStart: () => startGame(),
  onRestart: () => startGame(),
  onWeld: () => doWeld(),
  onUnweld: () => { if (unweldLast(game)) renderer.renderPlay(game); },
  onHowTo: () => { screen = SCREEN_START; renderer.showScreen(SCREEN_START); },
  onTile: (index) => doPick(index),
});

createInput({
  onAction(action, value) {
    if (action === ACTION_NEW) { startGame(); return; }
    if (action === ACTION_HOW) { screen = SCREEN_START; renderer.showScreen(SCREEN_START); return; }
    if (screen !== SCREEN_PLAY) return;
    if (action === ACTION_TILE) doPick(value);
    else if (action === ACTION_WELD) doWeld();
    else if (action === ACTION_UNWELD && unweldLast(game)) renderer.renderPlay(game);
  },
});

function startGame() {
  game = createGame(seed);
  screen = SCREEN_PLAY;
  renderer.showScreen(SCREEN_PLAY);
  game.feedback = 'Round 1 — read the clue, then weld the parts.';
  game.feedbackKind = 'info';
  renderer.renderPlay(game);
}

function doPick(index) {
  if (screen !== SCREEN_PLAY || game.over) return;
  const result = pickPart(game, index);
  if (result === 'ok') playPick();
  else if (result === 'wrong-part') playWrong();
  renderer.renderPlay(game);
}

function doWeld() {
  if (screen !== SCREEN_PLAY || game.over) return;
  const result = weld(game);
  if (result === 'forged') {
    playForge();
    renderer.renderPlay(game);
    advancing = true;
    setTimeout(() => {
      advancing = false;
      nextRound(game);
      if (game.over) { screen = SCREEN_END; renderer.renderEnd(game); renderer.showScreen(SCREEN_END); playWin(); }
      else renderer.renderPlay(game);
    }, 1700);
  } else if (result === 'short' || result === 'wrong-weld') {
    playWrong();
    renderer.renderPlay(game);
    if (game.over) {
      screen = SCREEN_END;
      renderer.renderEnd(game);
      renderer.showScreen(SCREEN_END);
      playLose();
    }
  }
}

// ---- deterministic screenshot staging: real rules, scripted moves ----

/** Rack index of the next part the current round needs. */
function neededTileIndex() {
  const round = currentRound(game);
  const needed = round.target.parts[round.picked.length];
  return round.rack.findIndex((tile) => tile.part === needed && !tile.used);
}

/** Rack index of a part that does not belong in the current word. */
function wrongTileIndex() {
  const round = currentRound(game);
  return round.rack.findIndex((tile) => !round.target.parts.includes(tile.part));
}

/** Play one round correctly through the real rules, with a fixed forge time. */
function forgeRoundCorrectly() {
  const round = currentRound(game);
  round.startedAt = Date.now() - 7000; // a steady 7 s forge: same bonus every run
  while (round.picked.length < round.target.parts.length) pickPart(game, neededTileIndex());
  weld(game);
  nextRound(game);
}

/** Lose one spark by welding with an empty bench, through the real rules. */
function loseSparkOnPurpose() {
  weld(game);
}

function stageShot(name) {
  if (name === 'start') {
    screen = SCREEN_START;
    renderer.showScreen(SCREEN_START);
    renderer.renderHud(game);
    return;
  }
  startGame();
  if (name === 'play') {
    pickPart(game, neededTileIndex());
    renderer.renderPlay(game);
    return;
  }
  if (name === 'wrong') {
    pickPart(game, wrongTileIndex());
    renderer.renderPlay(game);
    return;
  }
  if (name === 'end') {
    for (let i = 0; i < 7; i += 1) forgeRoundCorrectly();
    loseSparkOnPurpose();
    loseSparkOnPurpose();
    loseSparkOnPurpose();
    screen = SCREEN_END;
    renderer.renderEnd(game);
    renderer.showScreen(SCREEN_END);
    return;
  }
  // Unknown shot name: plain start screen.
  screen = SCREEN_START;
  renderer.showScreen(SCREEN_START);
}

if (shot) {
  stageShot(shot);
  // Paint twice, then signal the screenshot: the frame is settled and real.
  requestAnimationFrame(() => requestAnimationFrame(() => { window.__shotReady = true; }));
} else {
  screen = SCREEN_START;
  renderer.showScreen(SCREEN_START);
  renderer.renderHud(game);
}
