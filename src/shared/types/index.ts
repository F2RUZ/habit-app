export interface Habit {
  id: number;
  name: string;
  icon: string;
  createdAt: string;
  history: { date: string; completed: boolean }[];
}

export interface Achievement {
  id: number;
  name: string;
  badge: 'Bronze' | 'Silver' | 'Gold' | 'Legend';
  dateAchieved: string;
  description: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'motivational' | 'achievement';
  read: boolean;
  timestamp: number;
}
