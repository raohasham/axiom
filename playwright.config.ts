import { defineConfig } from '@playwright/test';
export default defineConfig({
	testDir: './tests',
	testMatch: '**/*.spec.ts',
	workers: 2,
	reporter: 'list',
	use: {
		baseURL: 'http://127.0.0.1:4173',
		trace: 'retain-on-failure',
		launchOptions: { executablePath: process.env.CHROMIUM_PATH }
	},
	webServer: {
		command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
		url: 'http://127.0.0.1:4173',
		reuseExistingServer: false,
		gracefulShutdown: { signal: 'SIGINT', timeout: 5000 },
		timeout: 120000
	}
});
