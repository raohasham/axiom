import { defineConfig } from '@playwright/test';
import base from './playwright.config';

const url = 'http://127.0.0.1:4174';
export default defineConfig({
	...base,
	testMatch: '**/*.consumer.ts',
	outputDir: 'test-results/consumer',
	use: { ...base.use, baseURL: url },
	webServer: {
		cwd: process.env.AXIOM_CONSUMER,
		command: 'npm exec -- vite preview --host 127.0.0.1 --port 4174 --strictPort',
		url,
		gracefulShutdown: { signal: 'SIGINT', timeout: 5000 }
	}
});
