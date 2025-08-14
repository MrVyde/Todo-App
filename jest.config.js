export default {
  transform: {
    '^.+\\.m?[jt]sx?$': 'babel-jest',
  },
  testEnvironment: 'node',
  setupFiles: ['jest-localstorage-mock'],
};

