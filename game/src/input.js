// WORD FORGE input: keyboard and mouse, one mapping for the whole game.
// Keys 1-6 pick rack tiles, Enter welds, Backspace unwelds, N starts a new game,
// H opens how-to-play. Buttons call the same callbacks, so mouse and keyboard agree.
export const ACTION_TILE = 'tile';
export const ACTION_WELD = 'weld';
export const ACTION_UNWELD = 'unweld';
export const ACTION_NEW = 'new';
export const ACTION_HOW = 'how';

export function createInput(callbacks) {
  function onKeyDown(event) {
    if (event.repeat) return;
    const key = event.key;
    if (key >= '1' && key <= '6') {
      callbacks.onAction(ACTION_TILE, Number(key) - 1);
      event.preventDefault();
    } else if (key === 'Enter') {
      callbacks.onAction(ACTION_WELD);
      event.preventDefault();
    } else if (key === 'Backspace') {
      callbacks.onAction(ACTION_UNWELD);
      event.preventDefault();
    } else if (key === 'n' || key === 'N') {
      callbacks.onAction(ACTION_NEW);
    } else if (key === 'h' || key === 'H') {
      callbacks.onAction(ACTION_HOW);
    }
  }
  window.addEventListener('keydown', onKeyDown);
  return { detach() { window.removeEventListener('keydown', onKeyDown); } };
}
