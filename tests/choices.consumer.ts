import { test, expect, type Page, type Locator } from '@playwright/test';

async function setup(page: Page, path = '/ssr.html') {
	await page.goto(path);
	await expect(page.locator('[data-ready=true]')).toBeVisible();
	const form = page.locator('#pets');
	const combo = form.getByRole('combobox', { name: 'Pet' });
	const select = form.getByRole('combobox', { name: 'Animal' });
	const owner = page.locator('#owner');
	const count = page.locator('#callbacks');
	const entries = () =>
		form.evaluate((el: HTMLFormElement) => Object.fromEntries(new FormData(el)));
	// Update the parent without moving focus away from the open list.
	const update = (name: string) =>
		page.getByRole('button', { name, exact: true }).dispatchEvent('click');
	return { form, combo, select, owner, count, entries, update };
}

async function active(control: Locator, label: string) {
	await expect
		.poll(() =>
			control.evaluate((el) => {
				const target = document.getElementById(el.getAttribute('aria-activedescendant') ?? '');
				const parent = document.getElementById(el.getAttribute('aria-controls') ?? '');
				if (!target || !parent?.contains(target) || target.getAttribute('aria-disabled') === 'true')
					return null;
				const row = target.getBoundingClientRect();
				const view = parent.getBoundingClientRect();
				return row.top >= view.top - 1 &&
					row.bottom <= view.bottom + 1 &&
					row.top >= 0 &&
					row.bottom <= window.innerHeight
					? target.textContent?.trim()
					: null;
			})
		)
		.toBe(label);
}

for (const path of ['/', '/ssr.html']) {
	test(
		'form reset synchronizes unchanged, changed, canceled and empty labels on ' + path,
		async ({ page }) => {
			const { combo, entries, update } = await setup(page, path);
			const reset = page.getByText('Reset pets');
			await expect(combo).toHaveValue('Cat');
			await reset.click();
			await expect(combo).toHaveValue('Cat');
			expect((await entries()).pet).toBe('cat');
			await update('Close and change');
			await expect(combo).toHaveValue('Dog');
			await page.getByLabel('Reset to').selectOption('cancel');
			await reset.click();
			await expect(combo).toHaveValue('Dog');
			expect((await entries()).pet).toBe('dog');
			await page.getByLabel('Reset to').selectOption('cat');
			await reset.click();
			await expect(combo).toHaveValue('Cat');
			await page.getByLabel('Reset to').selectOption('');
			await reset.click();
			await expect(combo).toHaveValue('');
			expect((await entries()).pet).toBe('');
		}
	);
	test(
		'withdrawn choices are visible, recoverable and cannot be silently submitted on ' + path,
		async ({ page }) => {
			const { form, combo, select, entries, update, owner, count } = await setup(page, path);
			const submit = () => form.evaluate((el: HTMLFormElement) => el.requestSubmit());
			await update('Remove cat');
			await expect(select).toHaveText('Selection unavailable');
			await expect(combo).toHaveValue('Selection unavailable');
			for (const control of [select, combo]) {
				await expect(control).toHaveAccessibleDescription('Selection unavailable');
				await expect(control).toHaveAttribute('aria-invalid', 'true');
			}
			await expect(owner).toHaveText('cat/cat');
			expect(await entries()).toMatchObject({ animal: '', pet: '' });
			await submit();
			await expect(page.locator('#submits')).toHaveText('0');
			await update('Restore');
			await expect(combo).toHaveValue('Cat');
			await expect(select).toHaveText('Cat');
			await expect(count).toHaveText('0');
			await submit();
			await expect(page.locator('#submits')).toHaveText('1');
			await update('Remove cat');
			await page.getByLabel('Retain record').check();
			await expect(combo).toHaveValue('Cat');
			expect(await entries()).toMatchObject({ animal: 'cat', pet: 'cat' });
			await page.getByLabel('Retain record').uncheck();
			await select.press('Enter');
			await page.getByRole('option', { name: 'Dog' }).click();
			await combo.fill('ho');
			await combo.press('Enter');
			expect(await entries()).toMatchObject({ animal: 'dog', pet: 'horse' });
			await expect(owner).toHaveText('dog/horse');
			await expect(count).toHaveText('2');
		}
	);
}

for (const virtual of [false, true]) {
	test(
		'parent dismissal drops the transient draft without changing the selection, virtual=' + virtual,
		async ({ page }) => {
			const { combo, entries, update, count } = await setup(page);
			if (virtual) await page.getByLabel('Virtual').check();
			await combo.fill('ho');
			await expect(page.getByRole('listbox').getByRole('option')).toHaveCount(1);
			await update('Close and change');
			await expect(combo).toHaveValue('Dog');
			await combo.press('ArrowDown');
			await expect(combo).toHaveValue('Dog');
			await expect(page.getByRole('listbox').getByRole('option')).toHaveCount(3);
			expect((await entries()).pet).toBe('dog');
			await expect(count).toHaveText('0');
		}
	);
	test(
		'reselection has consistent callbacks and form values, virtual=' + virtual,
		async ({ page }) => {
			test.setTimeout(60000);
			const { combo, count, entries, update } = await setup(page);
			if (virtual) await page.getByLabel('Virtual').check();
			let calls = 0;
			for (const policy of ['default', 'false', 'true']) {
				await page.getByLabel('Reselection').selectOption(policy);
				for (const method of ['key', 'pointer']) {
					await update('Close and change');
					await expect(combo).toHaveValue('Dog');
					await combo.press('ArrowDown');
					await active(combo, 'Dog');
					if (method === 'key') await combo.press('Enter');
					else await page.getByRole('option', { name: 'Dog' }).click();
					if (policy === 'true') calls++;
					await expect(count).toHaveText(String(calls));
					expect((await entries()).pet).toBe(policy === 'true' ? '' : 'dog');
					await combo.press('Escape');
				}
			}
		}
	);
}

for (const name of ['Animal', 'Pet', 'Group']) {
	test(
		'virtual ' + name + ' retains its cursor through refresh, reorder and removal',
		async ({ page }) => {
			const { form, entries, update, count } = await setup(page);
			await page.getByLabel('Virtual').check();
			const control = form.getByRole('combobox', { name });
			await control.press('ArrowDown');
			await active(control, 'Cat');
			await control.press('ArrowDown');
			await active(control, 'Dog');
			await update('Refresh');
			await active(control, 'Dog');
			await update('Reverse');
			await active(control, 'Dog');
			await update('Remove cat');
			await active(control, 'Dog');
			await control.press('Enter');
			await expect(count).toHaveText('1');
			expect((await entries())[name.toLowerCase()]).toBe('dog');
			if (name === 'Group') await control.press('Escape');
			await control.press('ArrowDown');
			await update('Remove dog');
			await active(control, 'Horse');
		}
	);
}
for (const [name, key] of [
	['Animal', 'Enter'],
	['Animal', 'Space'],
	['Pet', 'Enter']
]) {
	test(
		'virtual ' + name + ' rejects an in-place disabled update before ' + key,
		async ({ page }) => {
			const { form, entries, update, count } = await setup(page);
			await page.getByLabel('Virtual').check();
			const control = form.getByRole('combobox', { name });
			await control.press('ArrowDown');
			await active(control, 'Cat');
			await control.press('ArrowDown');
			await active(control, 'Dog');
			await update('Disable dog');
			await expect(page.getByRole('option', { name: 'Dog' })).toHaveAttribute(
				'aria-disabled',
				'true'
			);
			await active(control, 'Cat');
			await control.press(key);
			await expect(count).toHaveText('0');
			expect((await entries())[name.toLowerCase()]).toBe('cat');
		}
	);
}
