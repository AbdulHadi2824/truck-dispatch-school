// The board divides by loaded miles only. The truck also burns fuel on the empty ones.
export const realRate = (pay, loaded, empty) => pay / (loaded + empty);

export function bestMove(rate, needed, tooHeavy = false) {
  if (tooHeavy || rate < needed * 0.85) return 'Say no';
  return rate < needed * 1.15 ? 'Ask for more' : 'Take it';
}
