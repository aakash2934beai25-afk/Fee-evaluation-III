module.exports = {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.[jt]sx?$': ['babel-jest', { presets: [['@babel/preset-env', { targets: { node: 'current' } }], ['@babel/preset-react', { runtime: 'automatic' }]] }] },
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.js'],
  testMatch: ['**/*.test.jsx', '**/*.test.js'],
  moduleNameMapper: { '\\.(css|svg|png)$': '<rootDir>/src/__tests__/assetMock.cjs', '^(.*)/config/appConfig(?:\\.js)?$': '<rootDir>/src/__tests__/configMock.cjs' },
  collectCoverageFrom: ['src/utils/*.js', 'src/components/{StatCard,HabitForm,HabitTable,WeeklyMatrix,ProtectedRoute}.jsx', 'src/App.jsx'],
};
