// WORD FORGE rules: 10 rounds, 3 sparks, score for speed and streaks. Pure logic —
// no DOM here, so the same rules drive the live game and the screenshot staging.
import { WORD_BANK, allParts } from './wordbank.js';

export const ROUNDS_PER_GAME = 10;
export const SPARKS_PER_GAME = 3;
export const RACK_SIZE = 6;
export const BASE_POINTS = 100;
export const SPEED_BONUS_MAX = 50;
export const STREAK_STEP = 10;
/** Points a wrong pick costs: guessing tiles one by one must never beat reading the clue. */
export const WRONG_PICK_COST = 10;

/** A small seeded random generator (mulberry32) so ?seed=N replays the same game. */
export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates shuffle driven by the game's own random source. */
function shuffled(list, rand) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Build one round: pick the target word, then a rack of RACK_SIZE tiles — the word's
 * own parts plus decoys drawn from other words' parts, shuffled so the answer's order
 * is never the rack's order.
 */
export function buildRound(target, rand) {
  const decoyPool = allParts().filter((part) => !target.parts.includes(part));
  const decoys = shuffled(decoyPool, rand).slice(0, RACK_SIZE - target.parts.length);
  const rack = shuffled([...target.parts, ...decoys], rand).map((part) => ({
    part,
    // True when this tile is one of the target's parts, in rack order.
    belongs: target.parts.includes(part),
    used: false,
    wrong: false,
  }));
  return { target, rack, picked: [], startedAt: Date.now(), welded: false };
}

/** A fresh game: 10 different words, drawn in seed order, sparks full, score zero. */
export function createGame(seed) {
  const rand = createRandom(seed);
  const words = shuffled(WORD_BANK, rand).slice(0, ROUNDS_PER_GAME);
  const game = {
    seed,
    roundIndex: 0,
    rounds: words.map((word) => buildRound(word, rand)),
    score: 0,
    sparks: SPARKS_PER_GAME,
    streak: 0,
    bestStreak: 0,
    forged: [], // { word, clue, points, seconds } in the order they were forged
    missed: [], // target words the player failed to forge
    over: false,
    won: false,
    feedback: '',
    feedbackKind: 'info',
    wrongPart: null, // the part the forge just shook, for the renderer
  };
  return game;
}

export function currentRound(game) {
  return game.rounds[game.roundIndex];
}

/**
 * Pick a rack tile up into the weld bench. A part is judged the moment it is picked:
 * if it is not the next part the word needs, it shakes, the forge says which part is
 * wrong and why, and the tile stays on the rack — feedback on every move, no silent
 * failure. Returns 'ok' | 'wrong-part' | 'ignored'.
 */
export function pickPart(game, rackIndex) {
  const round = currentRound(game);
  if (game.over || round.welded) return 'ignored';
  const tile = round.rack[rackIndex];
  if (!tile || tile.used) return 'ignored';
  const needed = round.target.parts[round.picked.length];
  if (tile.part !== needed) {
    tile.wrong = true;
    game.wrongPart = tile.part;
    // A wrong pick costs points, so guessing tiles one by one cannot beat
    // thinking: the clue still has to be read. The score never drops below 0.
    game.score = Math.max(0, game.score - WRONG_PICK_COST);
    game.feedback = `✗ ${tile.part} does not belong in this word. Hint: ${round.target.hint} (−${WRONG_PICK_COST} pts)`;
    game.feedbackKind = 'bad';
    return 'wrong-part';
  }
  // A part that fits clears every earlier wrong mark: the rack is calm again.
  for (const other of round.rack) other.wrong = false;
  tile.used = true;
  round.picked.push(tile.part);
  game.wrongPart = null;
  game.feedback = round.picked.length === round.target.parts.length
    ? `✓ ${round.picked.join(' + ')} — press WELD to forge it!`
    : `✓ ${tile.part} fits! ${round.target.parts.length - round.picked.length} more part${round.target.parts.length - round.picked.length === 1 ? '' : 's'} to go.`;
  game.feedbackKind = 'good';
  return 'ok';
}

/** Take the last picked part back off the bench. */
export function unweldLast(game) {
  const round = currentRound(game);
  if (game.over || round.welded || round.picked.length === 0) return false;
  const part = round.picked.pop();
  const tile = round.rack.find((t) => t.part === part && t.used);
  if (tile) tile.used = false;
  game.wrongPart = null;
  game.feedback = round.picked.length === 0
    ? 'Bench cleared — pick a part to start welding.'
    : `↩ ${part} unwelded. Bench: ${round.picked.join(' + ')}.`;
  game.feedbackKind = 'info';
  return true;
}

/**
 * Weld the bench. A full bench that spells the target word forges it: points for the
 * word, a speed bonus for a quick forge and a streak bonus for forging in a row.
 * A bench that is short, or spells anything else, costs one spark and the forge says
 * exactly what went wrong. Returns 'forged' | 'short' | 'wrong-weld' | 'ignored'.
 */
export function weld(game) {
  const round = currentRound(game);
  if (game.over || round.welded) return 'ignored';
  if (round.picked.length < round.target.parts.length) {
    loseSpark(game, `Weld needs ${round.target.parts.length} parts — you have ${round.picked.length}. Pick ${round.target.parts.length - round.picked.length} more!`);
    return 'short';
  }
  const welded = round.picked.join('');
  if (welded !== round.target.word) {
    const badIndex = round.picked.findIndex((part, i) => part !== round.target.parts[i]);
    const badPart = badIndex === -1 ? round.picked[round.picked.length - 1] : round.picked[badIndex];
    loseSpark(game, `✗ ${badPart} does not fit here — ${welded} is not a word. Hint: ${round.target.hint}`);
    return 'wrong-weld';
  }
  const seconds = Math.max(1, Math.round((Date.now() - round.startedAt) / 1000));
  const speedBonus = Math.max(0, SPEED_BONUS_MAX - Math.max(0, seconds - 5) * 2);
  const streakBonus = game.streak * STREAK_STEP;
  const points = BASE_POINTS + speedBonus + streakBonus;
  game.score += points;
  game.streak += 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  round.welded = true;
  game.forged.push({ word: round.target.word, clue: round.target.clue, points, seconds });
  game.feedback = `🔥 FORGED! ${round.target.word} — ${round.target.clue} (+${points} pts${streakBonus > 0 ? `, streak ×${game.streak}` : ''})`;
  game.feedbackKind = 'good';
  game.wrongPart = null;
  return 'forged';
}

function loseSpark(game, message) {
  game.sparks -= 1;
  game.streak = 0;
  game.feedback = `${message} — one spark lost (${Math.max(0, game.sparks)} left).`;
  game.feedbackKind = 'bad';
  if (game.sparks <= 0) endGame(game, false);
}

/** Move to the next round; when the last word is forged, the game is won. */
export function nextRound(game) {
  if (game.over) return;
  const round = currentRound(game);
  if (!round.welded) game.missed.push(round.target);
  if (game.roundIndex + 1 >= ROUNDS_PER_GAME) {
    endGame(game, true);
    return;
  }
  game.roundIndex += 1;
  const next = currentRound(game);
  next.startedAt = Date.now();
  game.feedback = `Round ${game.roundIndex + 1} — read the clue, then weld the parts.`;
  game.feedbackKind = 'info';
  game.wrongPart = null;
}

function endGame(game, won) {
  game.over = true;
  game.won = won;
  const round = currentRound(game);
  if (!round.welded && !game.missed.includes(round.target)) game.missed.push(round.target);
}
