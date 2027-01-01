import { test, expect } from '@playwright/test';

test('tag validation requires submitted tags and respects IME, cancellation and form resets', async ({
	page
}) => {
	await page.goto('/components/tag-input');
	const input = page.locator('.demo').getByRole('textbox');
	await input.press('Backspace');
	await input.press('Backspace');
	await input.fill('draft');
	await expect(input).toHaveAccessibleDescription(/Press Enter/);
	await expect(page.locator('.demo [role=status]')).toHaveText('UI removed');
	const valid = () => input.evaluate((el: HTMLInputElement) => el.form!.checkValidity());
	expect(await valid()).toBe(false);
	await input.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
	await expect(input).toHaveValue('draft');
	await input.press(',');
	expect(await valid()).toBe(true);
	await expect(page.getByLabel('Remove draft')).toBeVisible();
	await input.evaluate((el: HTMLInputElement) => {
		el.form!.addEventListener('reset', (e) => e.preventDefault(), { once: true });
		el.form!.reset();
	});
	await expect(page.getByLabel('Remove draft')).toBeVisible();
	await input.fill('uncommitted');
	await input.evaluate((el: HTMLInputElement) => el.form!.reset());
	await expect(input).toHaveValue('');
	await expect(page.getByLabel('Remove UI')).toBeVisible();
	expect(
		await input.evaluate((el: HTMLInputElement) => new FormData(el.form!).getAll('topics'))
	).toEqual(['UI', 'Svelte']);
});

test('reduced motion, forced colors and keyboard scrolling', async ({ page, browserName }) => {
	await page.emulateMedia({
		reducedMotion: 'reduce',
		...(browserName === 'chromium' ? { forcedColors: 'active' } : {})
	});
	await page.goto('/components/spinner');
	await expect(page.locator('.demo [data-ax=spinner]').first()).toHaveCSS('animation-name', 'none');
	await page.goto('/components/virtual-list');
	const list = page.getByRole('region', { name: 'Customers' });
	await expect(list).toHaveAttribute('tabindex', '0');
	await list.press('End');
	await expect(list.getByText('Customer 10000', { exact: true })).toBeVisible();
	await page.goto('/components/switch');
	const toggle = page.getByRole('switch', { name: 'Email alerts' });
	if (browserName === 'chromium') await expect(toggle).toHaveCSS('appearance', 'auto');
	await toggle.press('Space');
	await expect(toggle).not.toBeChecked();
});
