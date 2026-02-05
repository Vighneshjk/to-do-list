import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Toast from './components/Toast';
import { AuthState, User, Task } from './types';
import { Loader2 } from 'lucide-react';
import { api } from './services/api';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [auth, setAuth] = React.useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
  });

  const [isLoading, setIsLoading] = React.useState(true);
  const [view, setView] = React.useState<'login' | 'register'>('login');
  const [activeTab, setActiveTab] = React.useState('dashboard');
  const [toast, setToast] = React.useState<{ title: string; message: string } | null>(null);

  React.useEffect(() => {
    const checkAuth = () => {
      try {
        const savedSession = localStorage.getItem('smart_task_pro_session');
        if (savedSession) {
          try {
            const session = JSON.parse(savedSession);
            if (session && session.user && session.token) {
              setAuth({
                ...session,
                isAuthenticated: true
              });
            } else {
              throw new Error("Invalid session structure");
            }
          } catch (e) {
            console.error("Failed to parse session", e);
            localStorage.removeItem('smart_task_pro_session');
          }
        }
      } catch (e) {
        console.error("Session check failed", e);
      } finally {
        setIsLoading(false);
      }
    };
    checkAuth();
  }, []);

  React.useEffect(() => {
    if (!auth.isAuthenticated) return;

    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }

    const checkAlarms = async () => {
      try {
        const tasks = await api.tasks.getAll();
        const now = new Date();

        tasks.forEach(async (task: Task) => {
          if (task.status === 'COMPLETED' || !task.alarmTime) return;

          const alarmDate = new Date(task.alarmTime);

          if (now >= alarmDate) {
            const lastNotifiedTime = task.lastNotified ? new Date(task.lastNotified).getTime() : 0;
            const timeSinceLastNotify = now.getTime() - lastNotifiedTime;

            const intervalMinutes = task.alarmInterval || 10;
            const intervalMs = intervalMinutes * 60 * 1000;

            let shouldNotify = false;

            if (lastNotifiedTime === 0) {
              shouldNotify = true;
            }
            else if (task.alarmRepeat && timeSinceLastNotify >= intervalMs) {
              shouldNotify = true;
            }

            if (shouldNotify) {
              const notificationTitle = `SmartTask Reminder: ${task.title}`;
              const notificationBody = `It's time for your task! Priority: ${task.priority}`;

              setToast({ title: notificationTitle, message: notificationBody });

              if (Notification.permission === 'granted') {
                new Notification(notificationTitle, {
                  body: notificationBody,
                  icon: '/favicon.ico',
                  tag: task.id
                });
              }

              try {
                const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
                audio.volume = 0.5;
                await audio.play();
              } catch (e) {
                console.warn("Audio setup failed (interaction needed first)", e);
              }

              try {
                await api.tasks.update(task.id, { lastNotified: now.toISOString() });
              } catch (e) {
                console.error("Failed to update task notification time", e);
              }
            }
          }
        });
      } catch (error) {
        console.error("Failed to check alarms:", error);
      }
    };

    checkAlarms();
    const interval = setInterval(checkAlarms, 60000);

    return () => clearInterval(interval);
  }, [auth.isAuthenticated]);


  const handleLoginSuccess = (user: User, token: string) => {
    const session = { user, token };
    localStorage.setItem('smart_task_pro_session', JSON.stringify(session));
    setAuth({ ...session, isAuthenticated: true });
  };

  const handleLogout = () => {
    localStorage.removeItem('smart_task_pro_session');
    setAuth({ user: null, token: null, isAuthenticated: false });
    setView('login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#050505] text-blue-500">
        <Loader2 className="w-12 h-12 animate-spin mb-4" />
        <p className="text-slate-400 animate-pulse">Initializing SmartTask...</p>
      </div>
    );
  }

  if (!auth.isAuthenticated) {
    return view === 'login' ? (
      <Login
        onSuccess={handleLoginSuccess}
        onNavigateToRegister={() => setView('register')}
      />
    ) : (
      <Register
        onSuccess={handleLoginSuccess}
        onNavigateToLogin={() => setView('login')}
      />
    );
  }

  return (
    <>
      <div className="flex min-h-screen bg-transparent text-slate-200 overflow-x-hidden">
        <Sidebar
          user={auth.user}
          onLogout={handleLogout}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'profile' ? (
            <Profile user={auth.user!} onUpdateUser={(user) => setAuth(prev => ({ ...prev, user }))} />
          ) : (
            <Dashboard user={auth.user!} activeTab={activeTab} />
          )}
        </main>
      </div>

      <AnimatePresence>
        {toast && (
          <Toast
            key="toast"
            title={toast.title}
            message={toast.message}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default App;
