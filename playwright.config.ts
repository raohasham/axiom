import { defineConfig } from '@playwright/test';
export default defineConfig({
	testDir: './tests',
	testMatch: '**/*.spec.ts',
	projects: [
		{
			name: 'chromium',
			use: { browserName: 'chromium', launchOptions: { executablePath: process.env.CHROMIUM_PATH } }
		},
		...(process.env.AXIOM_MATRIX
			? [
					{ name: 'firefox', use: { browserName: 'firefox' as const } },
					{ name: 'webkit', use: { browserName: 'webkit' as const } }
				]
			: [])
	],
	workers: 2,
	reporter: 'list',
	use: {
		baseURL: 'http://127.0.0.1:4173',
		trace: 'retain-on-failure'
	},
	webServer: {
		command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
		url: 'http://127.0.0.1:4173',
		reuseExistingServer: false,
		gracefulShutdown: { signal: 'SIGINT', timeout: 5000 },
		timeout: 120000
	}
});
