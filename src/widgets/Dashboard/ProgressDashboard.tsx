import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchHabits } from 'entities/habit/api/habitApi';
import { Habit } from 'shared/types';
import { getWeeklyStats, calculateStreak } from 'entities/habit/lib/streakLogic';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export const ProgressDashboard: React.FC = () => {
  const { data: habits = [], isLoading, error } = useQuery<Habit[]>({
    queryKey: ['habits'],
    queryFn: fetchHabits,
    refetchInterval: 60000,
  });

  if (isLoading) return <div className="p-8 dark:text-gray-300">Dashboard yuklanmoqda...</div>;
  if (error) return <div className="p-8 text-red-500">Xato: {error.message}</div>;

  const { chartData } = getWeeklyStats(habits);
  
  // Eng yaxshi streakni topish
  const bestOverallStreak = habits.reduce((max, habit) => {
      const { bestStreak } = calculateStreak(habit.history);
      return Math.max(max, bestStreak);
  }, 0);

  // O'tkazib yuborilgan kunlarni taxminiy hisoblash (oddiy simulyatsiya)
  const missedDaysCount = habits.reduce((total, habit) => {
      const today = new Date().toISOString().split('T')[0];
      const historySet = new Set(habit.history.map(h => h.date));
      if (!historySet.has(today)) return total + 1; // Bugun bajarilmagan odat
      return total;
  }, 0);


  return (
    <motion.div 
      className="p-6 rounded-xl shadow-glass dark:shadow-dark-glass bg-glass-bg dark:bg-dark-glass-bg backdrop-blur-md border border-white/10 dark:border-gray-700/50 space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl font-bold dark:text-white">Progress Dashboard 📈</h3>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-white/20 dark:bg-gray-700/50 rounded-lg text-center">
            <p className="text-3xl font-extrabold text-primary-blue dark:text-secondary-purple">{bestOverallStreak}</p>
            <p className="text-sm dark:text-gray-400">Eng Yaxshi Streak</p>
        </div>
        <div className="p-3 bg-white/20 dark:bg-gray-700/50 rounded-lg text-center">
            <p className="text-3xl font-extrabold text-red-500">{missedDaysCount}</p>
            <p className="text-sm dark:text-gray-400">Bugun Oʻtkazilgan</p>
        </div>
      </div>

      {/* Weekly Chart (Recharts) */}
      <div className="w-full h-48 bg-white/20 dark:bg-gray-700/50 p-3 rounded-lg">
        <h4 className="text-md font-semibold mb-2 dark:text-white">Haftalik Odatlar</h4>
        <ResponsiveContainer width="100%" height="90%">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
            <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: 'var(--color-text)' }} />
            <YAxis allowDecimals={false} stroke="#6b7280" tick={{ fill: 'var(--color-text)' }} />
            <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '5px' }}
                labelStyle={{ color: '#fff' }}
            />
            <Line 
                type="monotone" 
                dataKey="HabitsCompleted" 
                stroke="#4F46E5" 
                strokeWidth={2} 
                dot={false}
                activeDot={{ r: 5, fill: '#A855F7' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
