import { test, expect } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	test('record isolation and tag validation on ' + path, async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', (e) => errors.push(e.message));
		await page.goto(path);
		await expect(page.locator('[data-ready=true]')).toBeVisible();
		const team = page.getByRole('group', { name: 'Team' });
		await expect(team.getByRole('img')).toHaveCount(2);
		await expect(team.locator('[hidden],[department],[email]')).toHaveCount(0);
		await expect(page.getByRole('img', { name: 'Explicit' })).toHaveAttribute(
			'data-explicit',
			'kept'
		);
		const form = page.locator('#codes');
		const input = form.getByRole('textbox');
		const entries = () => form.evaluate((el: HTMLFormElement) => new FormData(el).getAll('codes'));
		for (const key of ['Enter', ',']) {
			await input.fill('bad');
			await input.press(key);
			await expect(input).toHaveValue('bad');
			await expect(form.locator('[data-count]')).toHaveText('0');
			await expect(form.getByRole('status')).not.toContainText('added');
			expect(await entries()).toEqual([]);
		}
		await input.fill(' ABC ');
		await input.press('Enter');
		await expect(form.locator('[data-count]')).toHaveText('1');
		expect(await entries()).toEqual(['ABC']);
		await form.getByText('Cancel code reset').click();
		await input.fill('more');
		await input.press(',');
		await expect(input).toHaveValue('more');
		expect(await form.evaluate((el: HTMLFormElement) => el.checkValidity())).toBe(false);
		expect(await entries()).toEqual(['ABC']);
		expect(errors).toEqual([]);
	});
}
