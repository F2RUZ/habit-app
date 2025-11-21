import { Achievement } from 'shared/types';

const API_URL = 'http://localhost:5000/achievements';

export const fetchAchievements = async (): Promise<Achievement[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Achievements yuklanmadi');
  return res.json();
};

export const createAchievement = async (newAchievement: Omit<Achievement, 'id'>): Promise<Achievement> => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newAchievement),
  });
  if (!res.ok) throw new Error('Yutuq serverga saqlanmadi');
  return res.json();
};
