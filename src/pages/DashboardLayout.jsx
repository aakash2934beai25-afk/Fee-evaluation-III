import { useState, useMemo } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { QuoteWidget } from '../components/QuoteWidget';
import { StatCard } from '../components/StatCard';
import { HabitForm } from '../components/HabitForm';
import { useOutletContext } from 'react-router-dom';
import { HabitTable } from '../components/HabitTable';

export function DashboardTableSection({ onToggle, onDelete }) {
  const { filteredHabits } = useOutletContext();
  return <HabitTable habits={filteredHabits} onToggle={onToggle} onDelete={onDelete} />;
}

export function DashboardLayout({ user, habits, onAddHabit, completedCount, completionRate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredHabits = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return habits.filter(h => {
      const matchesSearch = h.name.toLowerCase().includes(q);
      const matchesCat = selectedCategory === 'All' || h.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [habits, searchQuery, selectedCategory]);

  return (
    <div>
      <QuoteWidget />
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <StatCard label="Total Routines" value={habits.length} />
        <StatCard label="Completed Today" value={completedCount} />
        <StatCard label="Execution Rate" value={`${completionRate}%`} />
        <StatCard label="Active User" value={user.email} />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: '16px' }}>Configure New Routine</div>
          <HabitForm onAddHabit={onAddHabit} />
        </div>

        <div className="card">
          <div className="card-title" style={{ marginBottom: '16px' }}>Filter & Search Controls</div>
          <div className="form-group">
            <label className="form-label">Search Query</label>
            <input
              type="text"
              className="form-input"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Category Filter</label>
            <select className="form-select" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Professional">Professional</option>
              <option value="Technical">Technical</option>
              <option value="Health">Health</option>
            </select>
          </div>
        </div>
      </div>

      {/* Nested View Sub-Navigation */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <NavLink 
          to="/dashboard" 
          end 
          className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`}
        >
          Active Table
        </NavLink>
        <NavLink 
          to="/dashboard/grid" 
          className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`}
        >
          Matrix Grid View
        </NavLink>
      </div>

      {/* Renders the nested child route (<HabitTable> or <WeeklyMatrix>) */}
      <Outlet context={{ filteredHabits, habits }} />
    </div>
  );
}