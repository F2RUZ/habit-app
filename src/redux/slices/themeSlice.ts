import { createSlice } from '@reduxjs/toolkit';

type ThemeMode = 'light' | 'dark';

const loadThemeFromLocalStorage = (): ThemeMode => {
  if (typeof window !== 'undefined') {
    const savedTheme = localStorage.getItem('app-theme');
    return savedTheme === 'dark' ? 'dark' : 'light';
  }
  return 'light';
};

interface ThemeState {
  mode: ThemeMode;
}

const initialState: ThemeState = {
  mode: loadThemeFromLocalStorage(),
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      const newMode = state.mode === 'light' ? 'dark' : 'light';
      state.mode = newMode;
      localStorage.setItem('app-theme', newMode);
      if (newMode === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    initializeTheme: (state) => {
        if (state.mode === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }
  },
});

export const { toggleTheme, initializeTheme } = themeSlice.actions;
export default themeSlice.reducer;
