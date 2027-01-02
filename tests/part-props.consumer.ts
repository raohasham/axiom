import { expect, test } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	for (const external of [false, true]) {
		test(`choice parts and ${external ? 'external' : 'local'} form share disabled state and committed IDs on ${path}`, async ({
			page
		}) => {
			const errors: string[] = [];
			page.on('pageerror', (error) => errors.push(error.message));
			await page.goto(path);
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			if (external) await page.getByText('Assign part owner').click();
			const controls = page.locator('#part-local');
			const owner = external ? page.locator('#part-external') : controls;
			const state = () =>
				owner.evaluate((form: HTMLFormElement) => ({
					entries: Array.from(new FormData(form)),
					valid: form.checkValidity()
				}));
			const valid = {
				entries: [
					['project', 'a'],
					['projects', 'a'],
					['search', 'a'],
					['lookup', 'a']
				],
				valid: true
			};
			const lock = page.getByText('Toggle part lock');
			const chip = controls.getByRole('button', { name: 'Remove Alpha' });
			const visible = controls.locator('[data-ax=select],input[role=combobox]');
			await expect(visible).toHaveCount(4);
			for (const name of ['Project search', 'Project directory']) {
				const input = controls.getByRole('combobox', { name, exact: true });
				await expect(input).toHaveValue('Alpha');
				await expect(input).toBeEditable();
				await expect(input).toHaveAttribute('type', 'text');
				await expect(input).not.toHaveAttribute('name');
				await input.fill('br');
				expect(await state()).toEqual(valid);
				await input.press('Escape');
			}
			await lock.click();
			await expect(chip).toBeDisabled();
			for (const element of await visible.all()) await expect(element).toBeDisabled();
			const excluded = { entries: [], valid: true };
			expect(await state()).toEqual(excluded);
			await lock.click();
			await expect(chip).toBeEnabled();
			expect(await state()).toEqual(valid);
			await lock.click();
			await page.getByText('Clear part values').click();
			expect(await state()).toEqual(excluded);
			await lock.click();
			expect((await state()).valid).toBe(false);
			expect(errors).toEqual([]);
		});
	}
}
