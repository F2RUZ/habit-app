import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from 'redux/store';
import { addNotification, markAllAsRead } from 'redux/slices/notificationSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { FiBell, FiAlertCircle, FiMessageSquare, FiAward } from 'react-icons/fi';
import { Notification } from 'shared/types';

// WebSocket Simulation (Fake Polyfill)
const useWebSocketSimulation = (dispatch: AppDispatch) => {
    useEffect(() => {
        const messages = [
            "Hamma muvaffaqiyatlar kichik qadamlardan boshlanadi. Davom eting!",
            "Ertangi kun bugungi harakatlaringizga bog'liq. 💪",
            "Muvaffaqiyatsizlik - bu tugatish uchun emas, balki boshlash uchun signal.",
            "Odatlaringiz sizni shakllantiradi. Bugun o'zingizni yaxshilang.",
        ];
        
        // Har 60 sekundda random xabar yuborish
        const intervalId = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * messages.length);
            dispatch(addNotification({
                message: messages[randomIndex],
                type: 'motivational',
            }));
        }, 60000); 

        return () => clearInterval(intervalId);
    }, [dispatch]);
};

const getIcon = (type: Notification['type']) => {
    switch (type) {
        case 'achievement': return <FiAward className="text-yellow-500" />;
        case 'motivational': return <FiMessageSquare className="text-primary-blue" />;
        default: return <FiAlertCircle className="text-gray-500" />;
    }
};

export const NotificationPanel: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const notifications = useSelector((state: RootState) => state.notification.list);
  const unreadCount = notifications.filter(n => !n.read).length;

  useWebSocketSimulation(dispatch);

  return (
    <motion.div 
      className="p-4 rounded-xl shadow-glass dark:shadow-dark-glass bg-glass-bg dark:bg-dark-glass-bg backdrop-blur-md border border-white/10 dark:border-gray-700/50"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold dark:text-white flex items-center">
            <FiBell className="mr-2" /> Xabarlar 
            {unreadCount > 0 && (
                <span className="ml-2 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                    {unreadCount}
                </span>
            )}
        </h3>
        <button 
            onClick={() => dispatch(markAllAsRead())}
            className="text-sm text-primary-blue hover:text-indigo-600 transition"
        >
            Barchasini o'qildi
        </button>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
        <AnimatePresence>
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              className={`flex items-start p-3 rounded-lg border border-white/10 ${n.read ? 'opacity-70 dark:bg-gray-700' : 'bg-white/50 dark:bg-gray-800'}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex-shrink-0 mt-0.5 mr-3">{getIcon(n.type)}</div>
              <p className="text-sm dark:text-gray-200">{n.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
        {notifications.length === 0 && <p className="text-center text-sm text-gray-500">Xabarlar yo'q.</p>}
      </div>
    </motion.div>
  );
};
