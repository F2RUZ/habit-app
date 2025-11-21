import { Habit } from 'shared/types';

const API_URL = 'http://localhost:5000/habits';

export const fetchHabits = async (): Promise<Habit[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Habits yuklanmadi');
  return res.json();
};

export const createHabit = async (newHabit: Omit<Habit, 'id' | 'history'> & { history?: [] }): Promise<Habit> => {
  const habitToCreate = {
    ...newHabit,
    createdAt: new Date().toISOString().split('T')[0],
    history: [],
  };
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(habitToCreate),
  });
  if (!res.ok) throw new Error('Odat yaratilmadi');
  return res.json();
};

export const updateHabitCheckIn = async (habitId: number, currentHistory: Habit['history']): Promise<Habit> => {
  const today = new Date().toISOString().split('T')[0];
  const isCheckedInToday = currentHistory.some(h => h.date === today && h.completed);

  let newHistory: Habit['history'];
  if (isCheckedInToday) {
    newHistory = currentHistory.filter(h => h.date !== today);
  } else {
    newHistory = [...currentHistory.filter(h => h.date !== today), { date: today, completed: true }];
  }

  const res = await fetch(`${API_URL}/${habitId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ history: newHistory }),
  });
  if (!res.ok) throw new Error('Check-in muvaffaqiyatsiz');
  return res.json();
};

export const deleteHabit = async (habitId: number): Promise<void> => {
    const res = await fetch(`${API_URL}/${habitId}`, {
        method: 'DELETE',
    });
    if (!res.ok) throw new Error('Odat oʻchirilmadi');
};
