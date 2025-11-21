import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HomePage } from 'pages/HomePage/HomePage';
import { initializeTheme, toggleTheme } from 'redux/slices/themeSlice'; 
import { ThemeSwitcher } from 'features/theme/ThemeSwitcher';
import { RootState, AppDispatch } from 'redux/store';

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const themeMode = useSelector((state: RootState) => state.theme.mode);

  useEffect(() => {
    dispatch(initializeTheme());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-500 pb-12">
      <ThemeSwitcher currentMode={themeMode} onToggle={() => dispatch(toggleTheme())} />
      <HomePage />
    </div>
  );
}

export default App;
