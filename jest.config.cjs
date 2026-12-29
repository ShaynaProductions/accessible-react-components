module.exports = {
  testEnvironment: "jsdom",
  testMatch: [
    "<rootDir>/src/**/*.test.ts",
    "<rootDir>/src/**/*.test.tsx",
    "<rootDir>/showcase/**/*.test.ts",
    "<rootDir>/showcase/**/*.test.tsx",
  ],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  coverageProvider: "babel",
  coverageReporters: ["lcov", "text-summary"],
  coverageDirectory: "coverage",
  coveragePathIgnorePatterns: [
    "<rootDir>/src/.*/__development__/",
    "[/\\\\]__dev__[/\\\\]",
    "<rootDir>/src/types/",
    "<rootDir>/src/svg/*.*",
    "<rootDir>/src/.*/index.ts",
    "<rootDir>/storybook/*.*",
    "<rootDir>/test/*.*",
    "<rootDir>/dist/*.*",
  ],
  transform: {
    "^.+\\.(ts|tsx|js|jsx)$": "babel-jest",
  },
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
  coverageThreshold: {
    global: {
      statements: 100,
      branches: 100,
      functions: 100,
      lines: 100,
    },
  },
};
