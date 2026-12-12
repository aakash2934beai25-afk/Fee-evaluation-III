import { getMetrics, readStored } from '../utils/habits';
test('empty dashboard has zero completion', () => expect(getMetrics([])).toEqual({ completedCount: 0, completionRate: 0 }));
test('completion percentage rounds correctly', () => expect(getMetrics([{completed:true},{completed:false},{completed:true}])).toEqual({completedCount:2, completionRate:67}));
test('corrupted storage falls back safely', () => { localStorage.setItem('bad','{'); expect(readStored('bad', [])).toEqual([]); });
