
export const getTodayStr = () => new Date().toISOString().split('T')[0];

export const getLast7Days = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
};

export const getDayName = (dateStr: string) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const calculateStreak = (completedDates: string[]) => {
  if (completedDates.length === 0) return 0;
  
  const sorted = [...completedDates].sort((a, b) => b.localeCompare(a));
  const today = getTodayStr();
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  // If not completed today or yesterday, streak is 0
  if (!sorted.includes(today) && !sorted.includes(yesterday)) return 0;

  let currentStreak = 0;
  let checkDate = sorted.includes(today) ? new Date() : new Date(Date.now() - 86400000);

  while (true) {
    const dateStr = checkDate.toISOString().split('T')[0];
    if (completedDates.includes(dateStr)) {
      currentStreak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return currentStreak;
};
