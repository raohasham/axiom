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

for (const key of ['Enter', ',']) {
	test(
		'TagInput enforces minimum length on trimmed first and subsequent tags via ' + key,
		async ({ page }) => {
			await page.goto('/ssr.html');
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			const form = page.locator('#minimum');
			const input = form.getByRole('textbox');
			const count = form.locator('[data-count]');
			const values = () =>
				form.evaluate((el: HTMLFormElement) => new FormData(el).getAll('topics'));
			const valid = () => form.evaluate((el: HTMLFormElement) => el.checkValidity());
			await input.pressSequentially('ab');
			expect(await input.evaluate((el: HTMLInputElement) => el.validity.tooShort)).toBe(true);
			await input.press(key);
			expect(await values()).toEqual([]);
			await expect(input).toHaveValue('ab');
			await expect(count).toHaveText('0');
			await expect(form.getByRole('status')).toContainText('3');
			expect(await valid()).toBe(false);
			await input.pressSequentially('c');
			await input.press(key);
			expect(await values()).toEqual(['abc']);
			await expect(count).toHaveText('1');
			expect(await valid()).toBe(true);
			await input.pressSequentially(' xy ');
			await input.press(key);
			await expect(input).toHaveValue(' xy ');
			await expect(count).toHaveText('1');
			expect(await values()).toEqual(['abc']);
			expect(await valid()).toBe(false);
			await input.fill('');
			expect(await valid()).toBe(true);
			await input.pressSequentially(' xyz ');
			await input.press(key);
			expect(await values()).toEqual(['abc', 'xyz']);
			await expect(count).toHaveText('2');
		}
	);
}
