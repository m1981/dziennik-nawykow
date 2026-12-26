import { defineConfig, devices } from '@playwright/test';

// PLT-A i PLT-B z planu (rozdz. 2): silniki z układem ekranu telefonu, nie prawdziwe telefony.
export default defineConfig({
  forbidOnly: true,
  retries: 0,
  reporter: [['list']],
  projects: [
    { name: 'PLT-A', use: { ...devices['Pixel 7'] } },
    { name: 'PLT-B', use: { ...devices['iPhone 14 Pro'] } },
  ],
});
