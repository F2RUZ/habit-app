import { Habit } from 'shared/types';

interface StreakResult {
  currentStreak: number;
  bestStreak: number;
  weeklyCompletion: number;
}

export const calculateStreak = (history: Habit['history']): StreakResult => {
  if (!history || history.length === 0) {
    return { currentStreak: 0, bestStreak: 0, weeklyCompletion: 0 };
  }

  const completedDates = history
    .filter(h => h.completed)
    .map(h => new Date(h.date).getTime())
    .sort((a, b) => b - a);
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  let currentStreak = 0;
  let maxStreak = 0;
  let tempStreak = 0;

  if (completedDates.length > 0) {
      const latestDate = new Date(completedDates[0]);
      latestDate.setHours(0, 0, 0, 0);

      // Current Streak hisobi
      if (latestDate.getTime() === today.getTime() || latestDate.getTime() === yesterday.getTime()) {
        currentStreak = 1;
        tempStreak = 1;
        for (let i = 1; i < completedDates.length; i++) {
            const currentDate = new Date(completedDates[i]);
            currentDate.setHours(0, 0, 0, 0);
            
            const prevDate = new Date(completedDates[i-1]);
            prevDate.setHours(0, 0, 0, 0);
            
            const diffTime = Math.abs(prevDate.getTime() - currentDate.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
            
            if (diffDays === 1) {
                tempStreak++;
            } else if (diffDays > 1) {
                break; // Ketma-ketlik buzildi
            }
        }
        currentStreak = tempStreak;
      }
      
      // Best Streak hisobi
      const datesSet = new Set(completedDates.map(t => new Date(t).toISOString().split('T')[0]));
      if (datesSet.size > 0) {
        const earliestDate = new Date(completedDates[completedDates.length - 1]);
        const lastCheckDate = new Date(completedDates[0]);
        let date = new Date(earliestDate);
        let currentMax = 0;

        while (date.getTime() <= lastCheckDate.getTime()) {
            const dateStr = date.toISOString().split('T')[0];
            if (datesSet.has(dateStr)) {
                currentMax++;
            } else {
                maxStreak = Math.max(maxStreak, currentMax);
                currentMax = 0;
            }
            date.setDate(date.getDate() + 1);
        }
        maxStreak = Math.max(maxStreak, currentMax);
      }
  }

  // Weekly Completion (so'nggi 7 kun)
  let completedInLast7Days = 0;
  const daysInWeek = 7;
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - daysInWeek + 1);
  weekStart.setHours(0, 0, 0, 0);

  const weeklyDates = history.filter(h => {
      const hDate = new Date(h.date);
      hDate.setHours(0, 0, 0, 0);
      return h.completed && hDate.getTime() >= weekStart.getTime();
  });
  
  // Faqat unikal kunlarni hisoblash
  const uniqueWeeklyDates = new Set(weeklyDates.map(d => d.date)).size;
  const weeklyCompletion = Math.round((uniqueWeeklyDates / daysInWeek) * 100);

  return { 
    currentStreak: currentStreak, 
    bestStreak: Math.max(maxStreak, currentStreak),
    weeklyCompletion
  };
};

// Umumiy progress uchun
export const getWeeklyStats = (habits: Habit[]) => {
    const weeklyData: Record<string, number> = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        weeklyData[dateStr] = 0;
    }
    
    habits.forEach(habit => {
        habit.history.forEach(h => {
            if (h.completed && weeklyData.hasOwnProperty(h.date)) {
                weeklyData[h.date] += 1;
            }
        });
    });

    const chartData = Object.keys(weeklyData).map(date => ({
        name: date.slice(5), // YYYY-MM-DD -> MM-DD
        HabitsCompleted: weeklyData[date]
    }));
    
    return { chartData };
};
