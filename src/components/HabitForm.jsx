import { useState, memo } from 'react';

export const HabitForm = memo(({ onAddHabit }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Professional');
  const [target, setTarget] = useState('Daily');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddHabit(name.trim(), category, target);
    setName('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="routine-name" className="form-label">Routine Description</label>
        <input
          id="routine-name" type="text"
          className="form-input"
          placeholder="e.g., Code Review & Refactoring"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </div>
      <div className="grid-2">
        <div className="form-group">
          <label htmlFor="routine-category" className="form-label">Category</label>
          <select id="routine-category" className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="Professional">Professional</option>
            <option value="Technical">Technical</option>
            <option value="Health">Health</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="routine-target" className="form-label">Target Frequency</label>
          <select id="routine-target" className="form-select" value={target} onChange={e => setTarget(e.target.value)}>
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
          </select>
        </div>
      </div>
      <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Add Routine</button>
    </form>
  );
});