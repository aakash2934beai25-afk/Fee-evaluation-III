import { useState, useEffect, useMemo, useCallback, lazy, Suspense, useRef } from 'react';
import { Routes, Route, useNavigate, useOutletContext } from 'react-router-dom';
import './App.css';
import { getMetrics, readStored } from './utils/habits';

import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { ProtectedRoute } from './components/ProtectedRoute';
import { WeeklyMatrix } from './components/WeeklyMatrix';
import { HabitTable } from './components/HabitTable';

import { ClinicalLandingPage } from './pages/ClinicalLandingPage';
const PricingPage = lazy(() => import('./pages/PricingPage').then(module => ({ default: module.PricingPage })));
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage').then(module => ({ default: module.CourseDetailPage })));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage').then(module => ({ default: module.AnalyticsPage })));
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { DashboardLayout } from './pages/DashboardLayout';

// Returns an empty array [] so new users start with 0 routines
const loadHabitsForEmail = (email) => {
  if (!email) return [];
  const saved = readStored(`app_habits_${email.toLowerCase()}`, []);
  return Array.isArray(saved) ? saved : [];
};

function NestedHabitTableWrapper({ onToggle, onDelete }) {
  const { filteredHabits } = useOutletContext();
  return <HabitTable habits={filteredHabits} onToggle={onToggle} onDelete={onDelete} />;
}

function NestedMatrixWrapper({ onToggleDay }) {
  const { habits } = useOutletContext();
  return <WeeklyMatrix habits={habits} onToggleDay={onToggleDay} />;
}

export default function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => readStored('app_user', null) || null);
  const [theme, setTheme] = useState(() => localStorage.getItem('app_theme') || 'light');
  const [toastMsg, setToastMsg] = useState('');

  const [habits, setHabits] = useState(() => {
    const savedUser = readStored('app_user', null);
    return loadHabitsForEmail(savedUser?.email);
  });

  useEffect(() => {
    if (user?.email) {
      localStorage.setItem(`app_habits_${user.email.toLowerCase()}`, JSON.stringify(habits));
    }
  }, [habits, user]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('app_user', JSON.stringify(user));
  }, [user]);

  const toastTimer = useRef(null);
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  const toggleTheme = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), []);
  const navigateTo = useCallback(path => navigate(`/${path}`), [navigate]);
  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 3000);
  }, []);

  const closeToast = useCallback(() => setToastMsg(''), []);

  const handleLogin = useCallback((email) => {
    const formattedEmail = email.toLowerCase().trim();
    const rawName = formattedEmail.split('@')[0].replace('.', ' ');
    const name = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    
    const newUser = { name, email: formattedEmail };
    setUser(newUser);
    setHabits(loadHabitsForEmail(formattedEmail));
    showToast(`Authenticated as ${formattedEmail}`);
  }, [showToast]);

  const handleLogout = useCallback(() => {
    setUser(null);
    setHabits([]);
    showToast('Signed out of session.');
    navigate('/');
  }, [showToast, navigate]);

  const handleAddHabit = useCallback((name, category, target) => {
    const newHabit = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      name,
      category,
      target,
      completed: false,
      streak: 0,
      weeklyProgress: [false, false, false, false, false, false, false]
    };
    setHabits(prev => [...prev, newHabit]);
    showToast(`Added routine: "${name}"`);
  }, [showToast]);

  const toggleHabit = useCallback((id) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const status = !h.completed;
        return { ...h, completed: status, streak: status ? h.streak + 1 : Math.max(0, h.streak - 1) };
      }
      return h;
    }));
  }, []);

  const toggleWeeklyDay = useCallback((habitId, dayIndex) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        const updatedGrid = [...(h.weeklyProgress || [false, false, false, false, false, false, false])];
        updatedGrid[dayIndex] = !updatedGrid[dayIndex];
        return { ...h, weeklyProgress: updatedGrid };
      }
      return h;
    }));
  }, []);

  const deleteHabit = useCallback((id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
    showToast('Routine deleted.');
  }, [showToast]);

  const exportData = useCallback(() => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(habits));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `habit_tracker_${user?.email || 'export'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Exported user metrics to JSON.');
  }, [habits, user, showToast]);

  const { completedCount, completionRate } = useMemo(() => getMetrics(habits), [habits]);

  return (
    <div className="app-wrapper">
      <Toast message={toastMsg} onClose={closeToast} />

      {/* Render Navbar only after user signs in */}
      {user && (
        <Navbar 
          user={user} 
          theme={theme} 
          onToggleTheme={toggleTheme} 
          onLogout={handleLogout} 
        />
      )}

      <main className="main-content">
        <Suspense fallback={<p role="status">Loading page...</p>}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<ClinicalLandingPage user={user} onNavigate={navigateTo} />} />
          <Route path="/pricing" element={<PricingPage user={user} showToast={showToast} />} />
          <Route path="/courses/:courseId" element={<CourseDetailPage user={user} showToast={showToast} />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

          {/* Protected Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute user={user}>
                <DashboardLayout 
                  user={user}
                  habits={habits}
                  onAddHabit={handleAddHabit}
                  completedCount={completedCount}
                  completionRate={completionRate}
                />
              </ProtectedRoute>
            }
          >
            <Route index element={<NestedHabitTableWrapper onToggle={toggleHabit} onDelete={deleteHabit} />} />
            <Route path="grid" element={<NestedMatrixWrapper onToggleDay={toggleWeeklyDay} />} />
          </Route>

          <Route 
            path="/matrix" 
            element={
              <ProtectedRoute user={user}>
                <WeeklyMatrix habits={habits} onToggleDay={toggleWeeklyDay} />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/analytics" 
            element={
              <ProtectedRoute user={user}>
                <AnalyticsPage habits={habits} exportData={exportData} completionRate={completionRate} />
              </ProtectedRoute>
            } 
          />

          {/* Catch-all 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </main>
    </div>
  );
}