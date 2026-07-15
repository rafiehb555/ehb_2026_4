const nxPreset = {
  testMatch: ['**/+(*.)+(spec|test).+(ts|js)?(x)'],
  transform: { '^.+\\.(ts|js|html)$': 'ts-jest' },
  resolver: '@nx/jest/plugins/resolver',
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageReporters: ['text', 'lcov'],
};
module.exports = nxPreset;
