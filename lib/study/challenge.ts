export const CHALLENGE_START = '2026-12-08';
export const CHALLENGE_DAYS = 180;
export function getChallengeInfo(date = new Date()) {
  const start = new Date(`${CHALLENGE_START}T00:00:00`);
  const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const elapsed = Math.floor((today.getTime() - start.getTime()) / 86400000);
  const day = elapsed < 0 ? 0 : Math.min(elapsed + 1, CHALLENGE_DAYS);
  const phase = day <= 60 ? 1 : day <= 120 ? 2 : 3;
  const targetHours = phase === 1 ? 4 : phase === 2 ? 5 : 6;
  return { day, phase, targetHours, daysRemaining: Math.max(0, CHALLENGE_DAYS - day), progress: Math.round(day / CHALLENGE_DAYS * 100), isUpcoming: elapsed < 0, isComplete: elapsed >= CHALLENGE_DAYS };
}
export function formatDuration(seconds: number) { const h = Math.floor(seconds / 3600); const m = Math.floor(seconds % 3600 / 60); const s = seconds % 60; return [h,m,s].map(v => String(v).padStart(2,'0')).join(':'); }
