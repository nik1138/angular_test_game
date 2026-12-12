// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'angular-test-game-theme',
  language: 'angular-test-game-language',
  questionMode: 'angular-test-game-question-mode',
  questionTopics: 'angular-test-game-question-topics',
  gameMode: 'angular-test-game-game-mode',
  timer: 'angular-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
