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
