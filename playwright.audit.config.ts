import { defineConfig } from '@playwright/test';
import base from './playwright.config';

export default defineConfig({
	...base,
	projects: base.projects?.filter((project) => project.name === 'chromium'),
	testMatch: '**/*.audit.ts',
	timeout: 600000,
	use: { ...base.use, reducedMotion: 'reduce', trace: 'off' }
});
