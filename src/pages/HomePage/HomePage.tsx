import { HabitListSection } from 'widgets/HabitList/HabitListSection';
import { ProgressDashboard } from 'widgets/Dashboard/ProgressDashboard';
import { NotificationPanel } from 'features/notifications/NotificationPanel';

export const HomePage = () => {
  return (
    <div className="max-w-6xl mx-auto pt-8 px-4">
      <header className="mb-8">
        <h1 className="text-4xl font-extrabold dark:text-white">
          AI Habit Tracker
        </h1>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <HabitListSection /> 
        </div>
        
        <div className="lg:col-span-1 space-y-6">
          <ProgressDashboard />
          <NotificationPanel />
        </div>
      </div>
    </div>
  );
};
