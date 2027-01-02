import { expect, type Page } from '@playwright/test';

// The prerendered DOM and even window.load can precede SvelteKit's dynamic imports.
export async function ready(page: Page) {
	await expect(page.locator('main')).toHaveAttribute('data-hydrated', 'true');
}

export async function visit(page: Page, path: string) {
	const response = await page.goto(path);
	await ready(page);
	return response;
}
