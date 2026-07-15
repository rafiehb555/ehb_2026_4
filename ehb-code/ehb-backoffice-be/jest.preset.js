const preset = {
  testMatch: ['**/+(*.)+(spec|test).+(ts|js)?(x)'],
  transform: { '^.+\\.(ts|js|html)$': 'ts-jest' },
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageReporters: ['text', 'lcov'],
};
module.exports = preset;
