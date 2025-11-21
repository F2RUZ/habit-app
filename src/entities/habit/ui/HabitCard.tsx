import React from 'react';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { Habit, Achievement } from 'shared/types';
import { updateHabitCheckIn, deleteHabit } from 'entities/habit/api/habitApi';
import { calculateStreak } from 'entities/habit/lib/streakLogic';
import { checkNewAchievements } from 'entities/achievement/lib/achievementEngine';
import { createAchievement, fetchAchievements } from 'entities/achievement/api/achievementApi';
import { addNotification } from 'redux/slices/notificationSlice';
import { AppDispatch, RootState } from 'redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { AiOutlineDelete } from 'react-icons/ai';

interface HabitCardProps {
  habit: Habit;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit }) => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch<AppDispatch>();
  const today = new Date().toISOString().split('T')[0];
  const isCheckedInToday = habit.history.some(h => h.date === today && h.completed);
  const { currentStreak } = calculateStreak(habit.history); 

  // Achievementlar ro'yxatini yuklash
  const { data: achievedList = [] } = useQuery({
    queryKey: ['achievements'],
    queryFn: fetchAchievements,
    staleTime: 1000 * 60 * 60,
  });

  // Achievement POST mutation
  const achievementMutation = useMutation({
    mutationFn: (newAchievement: Omit<Achievement, 'id'>) => 
        createAchievement(newAchievement),
    onSuccess: (newAchievement) => {
        queryClient.invalidateQueries({ queryKey: ['achievements'] });
        dispatch(addNotification({
            message: `🎉 YANGI YUTUQ: ${newAchievement.name}`,
            type: 'achievement',
        }));
        // TODO: Global modal state ni o'rnatish
    }
  });

  // --- CHECK-IN MUTATION (OPTIMISTIC UPDATE) ---
  const checkInMutation = useMutation({
    mutationFn: (updatedHistory: Habit['history']) => 
      updateHabitCheckIn(habit.id, updatedHistory),
    
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ['habits'] });
      const previousHabits = queryClient.getQueryData<Habit[]>(['habits']);

      const newHistory = isCheckedInToday 
        ? habit.history.filter(h => h.date !== today)
        : [...habit.history.filter(h => h.date !== today), { date: today, completed: true }];
      const newHabits = previousHabits?.map(h => 
        h.id === habit.id ? { ...h, history: newHistory } : h
      );
      queryClient.setQueryData(['habits'], newHabits);
      return { previousHabits }; 
    },

    onError: (err, variables, context) => {
      if (context?.previousHabits) {
        queryClient.setQueryData(['habits'], context.previousHabits);
        alert("Server bilan muammo. Check-in bekor qilindi.");
      }
    },

    onSettled: (data, error) => {
      queryClient.invalidateQueries({ queryKey: ['habits'] });
      if (data && !error) { 
        const updatedHabit = data; 
        const newAchievements = checkNewAchievements(updatedHabit, achievedList);
        
        newAchievements.forEach(newAch => {
          achievementMutation.mutate(newAch);
        });
      }
    },
  });

  // --- DELETE MUTATION ---
  const deleteMutation = useMutation({
      mutationFn: deleteHabit,
      onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['habits'] });
      },
  });

  const handleCheckIn = () => {
    checkInMutation.mutate(habit.history);
    // TODO: Sound Effects (ping)
  };

  const handleDelete = () => {
      if (window.confirm("Rostdan ham bu odatni o'chirmoqchimisiz?")) {
          deleteMutation.mutate(habit.id);
      }
  }

  return (
    <motion.div 
      className={`p-6 rounded-2xl shadow-glass dark:shadow-dark-glass backdrop-blur-md transition-all duration-300 relative
                 ${isCheckedInToday ? 'bg-green-100/30 dark:bg-green-800/40 border border-green-400/30' : 'bg-glass-bg dark:bg-dark-glass-bg border border-white/10 dark:border-gray-700/50'}`}
      whileHover={{ scale: 1.02, rotateY: 5 }} 
      transition={{ type: "spring", stiffness: 300 }}
    >
      <motion.button 
          onClick={handleDelete}
          className="absolute top-3 right-3 p-1 text-gray-400 hover:text-red-500 transition"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
      >
          <AiOutlineDelete size={20} />
      </motion.button>

      <div className="flex items-start space-x-4">
        <span className="text-4xl">{habit.icon}</span>
        <div>
          <h3 className="text-xl font-bold dark:text-white">{habit.name}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Streak: <span className="font-mono text-primary-blue dark:text-secondary-purple">${currentStreak} kun</span>
          </p>
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="w-full bg-gray-300/50 dark:bg-gray-700 rounded-full h-2 mt-4 overflow-hidden">
        <motion.div 
            className="bg-primary-blue h-2 rounded-full" 
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(currentStreak * 10, 100)}%` }}
            transition={{ duration: 1, type: "tween" }}
        ></motion.div>
      </div>
      
      <motion.button
        onClick={handleCheckIn}
        disabled={checkInMutation.isPending || deleteMutation.isPending}
        className={`w-full mt-4 py-2 font-semibold rounded-lg transition duration-300 shadow-md disabled:opacity-50
                    ${isCheckedInToday 
                       ? 'bg-gray-400 hover:bg-gray-500 text-white' 
                       : 'bg-green-500 hover:bg-green-600 text-white'
                    }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {checkInMutation.isPending 
         ? 'Yuklanmoqda...' 
         : isCheckedInToday ? 'Bekor qilish' : 'Check-in (Bajarildi!)'}
      </motion.button>
    </motion.div>
  );
};

export default HabitCard;
