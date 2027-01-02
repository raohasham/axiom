import { test, expect, type Page } from '@playwright/test';

async function setup(page: Page, virtual: boolean) {
	await page.goto('/ssr.html');
	await expect(page.locator('[data-ready=true]')).toBeVisible();
	if (virtual) await page.getByLabel('Virtual', { exact: true }).check();
	const form = page.locator('#directory');
	const input = form.getByRole('combobox', { name: 'Employee' });
	const calls = form.locator('[data-calls]');
	const snapshot = () =>
		form.evaluate((node: HTMLFormElement) => [
			new FormData(node).get('employee'),
			node.checkValidity()
		]);
	async function search(label: string) {
		await input.fill('Bra');
		const row = page.getByRole('listbox').getByRole('option', { name: label });
		await expect(row).toBeVisible();
		await expect(row).toHaveAttribute('data-highlighted', '');
		return row;
	}
	return { input, calls, snapshot, search };
}
for (const virtual of [false, true]) {
	test(
		'confirmation refreshes a renamed record without duplicate events, virtual=' + virtual,
		async ({ page }) => {
			const { input, calls, snapshot, search } = await setup(page, virtual);
			await (await search('Bravo')).click();
			await expect(input).toHaveValue('Bravo');
			await expect(calls).toHaveText('b/1/1');
			await page.getByRole('button', { name: 'Rename employee' }).click();
			await search('New Bravo');
			await input.press('Escape');
			await expect(input).toHaveValue('Bravo');
			await (await search('New Bravo')).click();
			await expect(input).toHaveAttribute('aria-expanded', 'false');
			await expect(input).toHaveValue('New Bravo');
			expect(await snapshot()).toEqual(['b', true]);
			await expect(calls).toHaveText('b/1/1');
			await page.getByLabel('Allow clearing employee').check();
			await search('New Bravo');
			await input.press('Enter');
			await expect(input).toHaveValue('');
			await expect(calls).toHaveText('/2/2');
			expect(await snapshot()).toEqual(['', false]);
		}
	);
	test(
		'results only resolve an unavailable ID after explicit confirmation, virtual=' + virtual,
		async ({ page }) => {
			const { input, calls, snapshot, search } = await setup(page, virtual);
			await page.getByRole('button', { name: 'Load unresolved ID' }).click();
			await expect(input).toHaveValue('Selection unavailable');
			expect(await snapshot()).toEqual(['', false]);
			const row = await search('Bravo');
			expect(await snapshot()).toEqual(['', false]);
			await expect(row).toHaveAttribute('aria-selected', 'false');
			await input.press('Escape');
			await expect(input).toHaveValue('Selection unavailable');
			await search('Bravo');
			await input.press('Enter');
			await expect(input).toHaveValue('Bravo');
			await expect(input).toHaveAttribute('aria-expanded', 'false');
			expect(await snapshot()).toEqual(['b', true]);
			await expect(calls).toHaveText('b/0/0');
			await page.getByRole('button', { name: 'Rename employee' }).click();
			await search('New Bravo');
			await input.press('Enter');
			await expect(input).toHaveValue('New Bravo');
			await expect(calls).toHaveText('b/0/0');
		}
	);
}
