export function getTodayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function getWeekKeys(date = new Date()) {
  const start = new Date(date);
  const day = start.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() + mondayOffset);

  return Array.from({ length: 7 }, (_, index) => {
    const current = new Date(start);
    current.setDate(start.getDate() + index);
    return getTodayKey(current);
  });
}

export function getCompletedInWeek(habit, date = new Date()) {
  const weekKeys = new Set(getWeekKeys(date));
  return (habit.completedDates ?? []).filter((dateKey) => weekKeys.has(dateKey)).length;
}

export function getCompletionProgress(habit, date = new Date()) {
  return Math.min(100, Math.round((getCompletedInWeek(habit, date) / habit.target) * 100));
}

export function getCurrentStreak(habit, date = new Date()) {
  if (!Array.isArray(habit.completedDates) || habit.completedDates.length === 0) {
    return 0;
  }

  const completed = new Set(habit.completedDates);
  const cursor = new Date(date);
  cursor.setHours(0, 0, 0, 0);

  if (!completed.has(getTodayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (completed.has(getTodayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getMaxCurrentStreak(habits) {
  if (!Array.isArray(habits) || habits.length === 0) return 0;
  return Math.max(...habits.map((habit) => getCurrentStreak(habit)));
}

export function getLastSevenDays(date = new Date()) {
  return Array.from({ length: 7 }, (_, index) => {
    const current = new Date(date);
    current.setDate(date.getDate() - (6 - index));
    return getTodayKey(current);
  });
}

export function getCurrentWeeklyStreak(habit, date = new Date()) {
  if (!Array.isArray(habit.completedDates) || habit.completedDates.length === 0) {
    return 0;
  }

  const completed = new Set(habit.completedDates);
  const target = Number(habit.target);
  const cursor = new Date(date);
  cursor.setHours(0, 0, 0, 0);

  let streak = 0;

  function completedInWeek(startDate) {
    return getWeekKeys(startDate).filter((dateKey) => completed.has(dateKey)).length;
  }

  if (completedInWeek(cursor) >= target) {
    streak += 1;
  }

  cursor.setDate(cursor.getDate() - 7);

  while (completedInWeek(cursor) >= target) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 7);
  }

  return streak;
}
