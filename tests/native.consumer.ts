import { test, expect } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	test('native bindings match their string and number contracts on ' + path, async ({ page }) => {
		await page.goto(path);
		await expect(page.locator('[data-ready=true]')).toBeVisible();
		const form = page.locator('#numbers');
		const input = form.getByLabel('Quantity');
		const select = form.getByLabel('Count');
		const amount = form.locator('#quantity');
		const check = async (value: string) => {
			await expect(form.locator('#count')).toHaveText('string/' + value);
			await expect(select).toHaveValue(value);
			expect(await form.evaluate((el: HTMLFormElement) => new FormData(el).get('count'))).toBe(
				value
			);
		};
		await check('1');
		await expect(amount).toHaveText('undefined');
		await input.fill('0');
		await expect(amount).toHaveText('0');
		await input.fill('');
		await expect(amount).toHaveText('undefined');
		await input.press('-');
		await expect(amount).toHaveText('undefined');
		await select.selectOption('2');
		await check('2');
		await select.selectOption('');
		await check('');
		await form.getByText('Set numbers', { exact: true }).click();
		await check('2');
		await expect(input).toHaveValue('14');
		await form.getByText('Reset numbers').click();
		await check('1');
		await expect(amount).toHaveText('undefined');
	});
	test(
		'autosave validates the group before either change handler submits on ' + path,
		async ({ page }) => {
			await page.goto(path);
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			const form = page.locator('#autosave');
			const box = form.getByLabel('Bravo');
			for (let i = 0; i < 2; i++) {
				if (i) await form.getByText('Use bubbling change').click();
				await box.uncheck();
				await expect(form.getByRole('alert')).toBeVisible();
				await expect(form.locator('output')).toHaveText(i ? '["b"]' : '[]');
				await box.check();
				await expect(form.locator('output')).toHaveText(i ? '["b","b"]' : '["b"]');
			}
		}
	);
	test('file occurrences and accepted or canceled resets on ' + path, async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', (error) => errors.push(error.message));
		await page.goto(path);
		await expect(page.locator('[data-ready=true]')).toBeVisible();
		const form = page.locator('#duplicates');
		const input = form.getByLabel('Supporting files');
		const state = async (sizes: number[], valid: boolean) => {
			await expect(form.locator('#documents')).toHaveText(String(sizes.length));
			await expect(form.getByRole('listitem')).toHaveCount(sizes.length);
			expect(
				await form.evaluate((el: HTMLFormElement) => ({
					sizes: new FormData(el)
						.getAll('documents')
						.flatMap((file) => (file instanceof File && file.name ? [file.size] : [])),
					valid: el.checkValidity(),
					length: el.querySelector('input')?.files?.length
				}))
			).toEqual({ sizes, valid, length: sizes.length });
		};
		await input.evaluate((node) => {
			const data = new DataTransfer();
			const f = new File(['ok'], 'test.txt');
			data.items.add(f);
			data.items.add(f);
			data.items.add(new File(['123456'], 'test.txt'));
			node.dispatchEvent(
				new DragEvent('drop', { dataTransfer: data, bubbles: true, cancelable: true })
			);
		});
		await state([2, 2, 6], false);
		await form.getByRole('button', { name: 'Remove test.txt' }).nth(1).click();
		await state([2, 6], false);
		const toggle = form.getByText('Toggle reset prevention');
		const reset = form.getByText('Reset files');
		await toggle.click();
		await reset.click();
		await state([2, 6], false);
		await toggle.click();
		await reset.click();
		await state([], true);
		await input.setInputFiles({
			name: 'small.txt',
			mimeType: 'text/plain',
			buffer: Buffer.from('ok')
		});
		await state([2], true);
		await reset.click();
		await state([], true);
		expect(errors).toEqual([]);
	});
}
