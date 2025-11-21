import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createHabit } from 'entities/habit/api/habitApi';
import { motion } from 'framer-motion';

export const CreateHabitForm: React.FC = () => {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('✨'); 
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createHabit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['habits'] }); 
      setName('');
      setIcon('✨');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      mutation.mutate({ name, icon });
    }
  };

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="p-4 rounded-xl shadow-glass dark:shadow-dark-glass bg-glass-bg dark:bg-dark-glass-bg backdrop-blur-md border border-white/10 dark:border-gray-700/50"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex space-x-3 items-center">
        <input
          type="text"
          value={icon}
          onChange={(e) => setIcon(e.target.value)}
          placeholder="Icon"
          maxLength={2}
          className="w-16 p-2 text-center text-xl bg-white/30 dark:bg-gray-700/50 rounded-lg outline-none transition-colors dark:text-white"
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Yangi odat nomini kiriting"
          className="flex-grow p-3 bg-white/30 dark:bg-gray-700/50 rounded-lg outline-none focus:ring-2 focus:ring-primary-blue transition-colors dark:text-white dark:placeholder-gray-400"
          required
        />
        <motion.button
          type="submit"
          disabled={mutation.isPending}
          className="px-4 py-3 bg-primary-blue text-white font-semibold rounded-lg shadow-md hover:bg-indigo-600 transition duration-300 disabled:opacity-50"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {mutation.isPending ? 'Qoʻshilmoqda...' : 'Qoʻshish'}
        </motion.button>
      </div>
      {mutation.isError && (
        <p className="mt-2 text-sm text-red-500">Xatolik: {mutation.error.message}</p>
      )}
    </motion.form>
  );
};
