// WORD FORGE renderer: turns game state into DOM. It owns the three screens
// (how-to-play, play, end), the HUD, the rack, the weld bench and the feedback line.
import { ROUNDS_PER_GAME, SPARKS_PER_GAME, currentRound } from './forge.js';

const $ = (id) => document.getElementById(id);

export const SCREEN_START = 'start';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

export function createRenderer(callbacks) {
  const els = {
    hudScore: $('hud-score'),
    hudRound: $('hud-round'),
    hudStreak: $('hud-streak'),
    hudSparks: $('hud-sparks'),
    start: $('screen-start'),
    play: $('screen-play'),
    end: $('screen-end'),
    clueText: $('clue-text'),
    partsHint: $('parts-hint'),
    bench: $('bench'),
    feedback: $('feedback'),
    rack: $('rack'),
    forgedList: $('forged-list'),
    endTitle: $('end-title'),
    endScore: $('end-score'),
    endStats: $('end-stats'),
    endWords: $('end-words'),
    status: $('status'),
  };

  $('btn-start').addEventListener('click', callbacks.onStart);
  $('btn-again').addEventListener('click', callbacks.onRestart);
  $('btn-weld').addEventListener('click', callbacks.onWeld);
  $('btn-unweld').addEventListener('click', callbacks.onUnweld);
  $('btn-how').addEventListener('click', callbacks.onHowTo);

  function showScreen(name) {
    els.start.classList.toggle('hidden', name !== SCREEN_START);
    els.play.classList.toggle('hidden', name !== SCREEN_PLAY);
    els.end.classList.toggle('hidden', name !== SCREEN_END);
  }

  function renderHud(game) {
    els.hudScore.textContent = `SCORE ${game.score}`;
    els.hudRound.textContent = `ROUND ${Math.min(game.roundIndex + 1, ROUNDS_PER_GAME)}/${ROUNDS_PER_GAME}`;
    els.hudStreak.textContent = `STREAK ${game.streak}`;
    const sparks = '✦'.repeat(Math.max(0, game.sparks)) + '✧'.repeat(Math.max(0, SPARKS_PER_GAME - game.sparks));
    els.hudSparks.textContent = `SPARKS ${sparks}`;
    els.hudSparks.classList.toggle('lost', game.sparks === 0);
  }

  function renderBench(game) {
    const round = currentRound(game);
    els.bench.innerHTML = '';
    if (round.picked.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'bench-empty';
      empty.textContent = 'Weld bench — pick tiles below to build the word';
      els.bench.appendChild(empty);
      return;
    }
    round.picked.forEach((part, index) => {
      if (index > 0) {
        const plus = document.createElement('span');
        plus.className = 'bench-plus';
        plus.textContent = '+';
        els.bench.appendChild(plus);
      }
      const slot = document.createElement('span');
      slot.className = 'bench-slot fits';
      slot.textContent = part;
      els.bench.appendChild(slot);
    });
  }

  function renderWordShape(game) {
    // The word taking shape: each part a block of blanks as long as the part,
    // filled in green the moment the part is welded onto the bench.
    const round = currentRound(game);
    const shape = $('word-shape');
    shape.innerHTML = '';
    round.target.parts.forEach((part, index) => {
      const block = document.createElement('span');
      const picked = index < round.picked.length;
      block.className = 'shape-block' + (picked ? ' filled' : '');
      block.textContent = picked ? part : '·'.repeat(part.length);
      shape.appendChild(block);
    });
  }

  function renderRack(game) {
    const round = currentRound(game);
    els.rack.innerHTML = '';
    round.rack.forEach((tile, index) => {
      const button = document.createElement('button');
      // A wrong tile keeps its red mark until a fitting part is picked: the
      // feedback stays visible in a still frame, not just during the shake.
      button.className = 'tile' + (tile.used ? ' used' : '') + (tile.wrong ? ' wrong shake' : '');
      button.disabled = tile.used || game.over;
      button.innerHTML = `<span class="key">${index + 1}</span>${tile.part}`;
      button.addEventListener('click', () => callbacks.onTile(index));
      els.rack.appendChild(button);
    });
  }

  function renderFeedback(game) {
    els.feedback.textContent = game.feedback;
    els.feedback.className = game.feedbackKind;
    els.status.textContent = game.feedback;
  }

  function renderForged(game) {
    if (game.forged.length === 0) {
      els.forgedList.innerHTML = '';
      return;
    }
    els.forgedList.innerHTML = 'Forged so far: ' + game.forged
      .map((f) => `<b>${f.word}</b> (+${f.points})`).join(' · ');
  }

  function renderPlay(game) {
    const round = currentRound(game);
    els.clueText.textContent = `\u201C${round.target.clue}\u201D`;
    els.partsHint.textContent = `Weld ${round.target.parts.length} parts · ${round.target.word.length} letters · round ${game.roundIndex + 1} of ${ROUNDS_PER_GAME}`;
    renderHud(game);
    renderBench(game);
    renderWordShape(game);
    renderRack(game);
    renderFeedback(game);
    renderForged(game);
  }

  function renderEnd(game) {
    renderHud(game);
    els.endTitle.textContent = game.won ? '🔥 FORGE COMPLETE!' : '❄ THE FORGE WENT COLD';
    els.endScore.textContent = `Final score: ${game.score}`;
    els.endStats.innerHTML = [
      `Words forged: <b>${game.forged.length} of ${ROUNDS_PER_GAME}</b>`,
      `Best streak: <b>${game.bestStreak}</b>`,
      `Sparks left: <b>${Math.max(0, game.sparks)}</b>`,
    ].join(' &nbsp;·&nbsp; ');
    const forgedLines = game.forged.map((f) => `<div>🔥 <b>${f.word}</b> — ${f.clue} <i>(+${f.points} pts, ${f.seconds}s)</i></div>`);
    const missedLines = game.missed.map((w) => `<div class="missed">✗ ${w.word} — ${w.clue}</div>`);
    els.endWords.innerHTML = forgedLines.concat(missedLines).join('') || '<div>No words forged yet — try again!</div>';
  }

  return {
    showScreen,
    renderHud,
    renderPlay,
    renderEnd,
    renderFeedback,
    renderRack,
    renderBench,
  };
}
