import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchHabits } from 'entities/habit/api/habitApi';
import { Habit } from 'shared/types';
import HabitCard from 'entities/habit/ui/HabitCard';
import { CreateHabitForm } from 'features/habit-management/CreateHabitForm';

export const HabitListSection: React.FC = () => {
  const { data: habits, isLoading, error } = useQuery<Habit[]>({
    queryKey: ['habits'],
    queryFn: fetchHabits,
    refetchInterval: 60000, 
  });

  if (isLoading) {
    return <div className="text-center p-8 dark:text-gray-300">Odatlar yuklanmoqda...</div>;
  }

  if (error) {
    return <div className="text-center p-8 text-red-500 dark:text-red-400">Xatolik: {error.message}</div>;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold dark:text-white">Kunlik Odatlaringiz 📝</h2>
      
      {/* Habit Creation Form (Feature) */}
      <CreateHabitForm /> 
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {habits?.length === 0 ? (
          <p className="text-lg italic dark:text-gray-400">Hali hech qanday odat qo'shilmagan.</p>
        ) : (
          habits?.map((habit) => (
            <HabitCard key={habit.id} habit={habit} />
          ))
        )}
      </div>
    </div>
  );
};
