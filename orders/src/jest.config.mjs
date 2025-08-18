// jest.config.mjs
export default {
  testEnvironment: "node",
  verbose: true,
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transform: {},
  injectGlobals: false,
};
