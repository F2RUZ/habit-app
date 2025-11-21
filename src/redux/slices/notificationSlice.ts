import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Notification } from 'shared/types';

interface NotificationState {
  list: Notification[];
}

const initialState: NotificationState = {
  list: [],
};

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    addNotification: (state, action: PayloadAction<Omit<Notification, 'id' | 'timestamp' | 'read'>>) => {
      const newNotification: Notification = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: Date.now(),
        read: false,
      };
      state.list.unshift(newNotification);
      state.list = state.list.slice(0, 5);
    },
    markAllAsRead: (state) => {
      state.list = state.list.map(n => ({ ...n, read: true }));
    }
  },
});

export const { addNotification, markAllAsRead } = notificationSlice.actions;
export default notificationSlice.reducer;
