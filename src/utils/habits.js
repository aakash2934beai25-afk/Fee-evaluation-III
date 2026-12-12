export function getMetrics(habits) {
  const completedCount = habits.filter(habit => habit.completed).length;
  return { completedCount, completionRate: habits.length ? Math.round(completedCount / habits.length * 100) : 0 };
}
export function readStored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
