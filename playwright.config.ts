import { defineConfig, devices } from '@playwright/test';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

  use: {
    /* Day 3 Goal: Visual evidence for debugging Wix-specific challenges */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure', // Captures screenshot at moment of failure [cite: 22, 153]
    video: 'retain-on-failure',    // Keeps video recording only if test fails [cite: 23, 153]
  },

  projects: [
    /* 1. Global Setup project to run the one-time authentication [cite: 120, 153] */
    { 
      name: 'setup', 
      testMatch: /.*\.setup\.ts/ 
    },

    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        /* 2. Load the saved cookies/localStorage from your JSON file [cite: 19, 59, 153] */
        storageState: 'playwright/.auth/user.json', 
      },
      /* 3. Ensure the login happens before any chromium tests run [cite: 120, 153] */
      dependencies: ['setup'], 
    },

    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },

    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});