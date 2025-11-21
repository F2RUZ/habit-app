import { Habit, Achievement } from 'shared/types';
import { calculateStreak } from 'entities/habit/lib/streakLogic';

const ACHIEVEMENT_RULES = [
  { 
    id: 101, 
    badge: 'Bronze', 
    name: '3 Kunli Harbiy', 
    condition: (streak: number) => streak >= 3 
  },
  { 
    id: 102, 
    badge: 'Silver', 
    name: 'Muvaffaqiyatli Haftalik', 
    condition: (streak: number) => streak >= 7 
  },
  { 
    id: 103, 
    badge: 'Gold', 
    name: '15 Kunlik Chempion', 
    condition: (streak: number) => streak >= 15 
  },
];

export const checkNewAchievements = (
  habit: Habit, 
  achievedList: Achievement[]
): Achievement[] => {
  const { currentStreak } = calculateStreak(habit.history);
  const newAchievements: Achievement[] = [];
  const today = new Date().toISOString().split('T')[0];

  ACHIEVEMENT_RULES.forEach(rule => {
    const alreadyAchieved = achievedList.some(a => a.id === rule.id);

    if (rule.condition(currentStreak) && !alreadyAchieved) {
      newAchievements.push({
        id: rule.id,
        name: rule.name,
        badge: rule.badge as Achievement['badge'],
        dateAchieved: today,
        description: `Odat: "${habit.name}" bo'yicha ${currentStreak} kunlik ketma-ketlikni bajardingiz!`,
      });
    }
  });

  return newAchievements;
};
