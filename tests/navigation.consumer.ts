import { test, expect } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	test('availability updates move only the calendar cursor on ' + path, async ({ page }) => {
		await page.goto(path);
		await expect(page.locator('[data-ready=true]')).toBeVisible();
		const booking = page.locator('#booking');
		const check = async (date: string) => {
			await expect(booking.locator('#dates')).toHaveText(date + '/2026-06-12');
			await expect(booking.getByLabel('Select a month')).toHaveValue(
				String(Number(date.slice(5, 7)))
			);
			const current = booking.locator('[data-calendar-day][tabindex="0"]:not([data-disabled])');
			await expect(current).toHaveCount(1);
			await expect(current).toHaveText(String(Number(date.slice(-2))));
		};
		await check('2026-06-12');
		await booking.getByText('August only').click();
		await check('2026-08-05');
		await booking.getByText('Expand availability').click();
		await check('2026-08-05');
		await booking.getByText('Through April').click();
		await check('2026-04-25');
	});
}
for (const virtual of [false, true]) {
	test(
		'filter broadening keeps the displayed fallback with virtual=' + virtual,
		async ({ page }) => {
			await page.goto('/ssr.html');
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			if (virtual) await page.getByLabel('Virtual', { exact: true }).check();
			const form = page.locator('#filtered');
			const input = form.getByRole('combobox', { name: 'Filtered person' });
			const active = async (text: string) => {
				await expect
					.poll(() =>
						input.evaluate((node) => {
							const id = node.getAttribute('aria-activedescendant');
							return id ? document.getElementById(id)?.textContent?.trim() : undefined;
						})
					)
					.toBe(text);
			};
			await input.fill('b');
			await active('Beta');
			await input.press('ArrowDown');
			await active('Bravo');
			await input.press('e');
			await active('Beta');
			await input.press('Backspace');
			await active('Beta');
			await input.press('Enter');
			await expect(input).toHaveValue('Beta');
			await expect(input).not.toHaveAttribute('aria-activedescendant', /.+/);
			await expect(form.locator('#confirmed')).toHaveText('b');
			expect(await form.evaluate((node: HTMLFormElement) => new FormData(node).get('filter'))).toBe(
				'b'
			);
		}
	);
}
