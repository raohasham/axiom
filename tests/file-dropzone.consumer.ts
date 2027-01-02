import { expect, test } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	test('file binding, single-file drops and owning form resets on ' + path, async ({ page }) => {
		await page.goto(path);
		await expect(page.locator('[data-ready=true]')).toBeVisible();
		const input = page.getByLabel('Portrait', { exact: true });
		const form = page.locator('#identity');
		const status = page.locator('#file-state');
		const file = () =>
			form.evaluate((node: HTMLFormElement) => (new FormData(node).get('portrait') as File).name);
		const drop = async (count: number) =>
			input.evaluate((el, n) => {
				const dataTransfer = new DataTransfer();
				for (let i = 0; i < n; i++)
					dataTransfer.items.add(new File(['data'], 'file' + i + '.png', { type: 'image/png' }));
				el.dispatchEvent(new DragEvent('drop', { dataTransfer, bubbles: true, cancelable: true }));
			}, count);
		await expect(status).toHaveText('0/0');
		await drop(1);
		await expect(status).toHaveText('1/1');
		await expect(page.getByText('1. file0.png')).toBeVisible();
		expect(await file()).toBe('file0.png');
		await drop(2);
		await expect(page.getByText('Choose only one file.')).toBeVisible();
		await expect(status).toHaveText('1/1');
		expect(await file()).toBe('file0.png');
		await form.evaluate((el: HTMLFormElement) => el.reset());
		await expect(status).toHaveText('0/1');
		await expect(page.getByText('Choose only one file.')).toHaveCount(0);
		await drop(1);
		await page.getByRole('button', { name: 'Clear portrait' }).click();
		await expect(status).toHaveText('0/2');
		expect(await file()).toBe('');
		expect(await form.evaluate((el: HTMLFormElement) => el.checkValidity())).toBe(false);
	});
}

for (const method of ['picker', 'drop']) {
	test(
		'upload-on-change validates the current files synchronously through ' + method,
		async ({ page }) => {
			await page.goto('/ssr.html');
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			const form = page.locator('#upload-now');
			const picker = form.getByLabel('Quick upload');
			const sent = form.locator('[data-uploads]');
			const set = async (...names: string[]) => {
				if (method === 'picker') {
					await picker.setInputFiles(
						names.map((name) => ({
							name,
							mimeType: 'application/pdf',
							buffer: Buffer.from('test')
						}))
					);
				} else {
					await picker.evaluate((el, items) => {
						const dataTransfer = new DataTransfer();
						for (const name of items)
							dataTransfer.items.add(new File(['test'], name, { type: 'application/pdf' }));
						el.dispatchEvent(
							new DragEvent('drop', { dataTransfer, bubbles: true, cancelable: true })
						);
					}, names);
				}
			};
			await set('one.pdf', 'two.pdf', 'three.pdf');
			await expect(form.getByRole('alert')).toHaveText('Choose up to 2 files.');
			expect(await sent.textContent()).toBe('');
			await set('valid.pdf');
			await expect(sent).toHaveText('valid.pdf');
			await set('a.pdf', 'b.pdf', 'c.pdf');
			await form.getByRole('button', { name: 'Remove b.pdf' }).click();
			await expect(sent).toHaveText('valid.pdf|a.pdf,c.pdf');
			await expect(form.locator('[data-validity]')).toHaveText(
				[false, true, false, true].map((valid) => 'input-' + valid + ',change-' + valid).join(',')
			);
		}
	);
}
