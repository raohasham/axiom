import { test, expect } from '@playwright/test';
import { visit } from './visit.js';

test('calendar supports month and year jumps, unavailable dates, sidebar keeps link names', async ({
	page
}) => {
	await visit(page, '/components/calendar');
	const demo = page.locator('.demo');
	await demo.getByRole('checkbox').check();
	await demo.getByLabel('Select a year').selectOption('2028');
	await demo.getByLabel('Select a month').selectOption('2');
	await expect(demo).toContainText('February 2028');
	await expect(demo.locator('[data-calendar-day][data-unavailable]').first()).toHaveText('13');
	await expect(demo.locator('[data-calendar-day][data-unavailable]').first()).toHaveAttribute(
		'aria-disabled',
		'true'
	);
	await visit(page, '/components/sidebar');
	const nav = page.getByRole('navigation', { name: 'Workspace' });
	await nav.getByLabel('Collapse navigation').press('Space');
	await expect(nav.getByRole('link', { name: 'Components' })).toHaveAttribute(
		'aria-current',
		'page'
	);
	await expect(nav.getByLabel('Expand navigation')).toBeFocused();
	await nav.getByLabel('Expand navigation').press('Enter');
	await nav.getByRole('link', { name: 'Guides' }).press('Enter');
	await expect(page).toHaveURL(/\/guides$/);
});

test('partial-year navigation retains a keyboard day without selecting it', async ({ page }) => {
	await visit(page, '/components/calendar');
	const demo = page.locator('.demo');
	await demo.getByRole('checkbox').check();
	const year = demo.getByLabel('Select a year');
	const month = demo.getByLabel('Select a month');
	const available = demo.locator('[data-calendar-day][tabindex="0"]:not([data-disabled])');
	await expect(year.locator('option')).toHaveText(['2025', '2026', '2027', '2028']);
	for (const [target, expected, count, day] of [
		['2025', '10', 3, '1'],
		['2028', '8', 8, '30']
	] as const) {
		await year.selectOption(target);
		await expect(month).toHaveValue(expected);
		await expect(month.locator('option')).toHaveCount(count);
		await expect(available).toHaveCount(1);
		await expect(available).toHaveText(day);
		await expect(demo).toContainText(
			'Selected 2026-06-12 · Viewing ' + target + '-' + expected.padStart(2, '0')
		);
	}
	await year.focus();
	await page.keyboard.press('Tab');
	await expect(available).toBeFocused();
	await page.keyboard.press('ArrowLeft');
	await expect(available).toHaveText('29');
	await page.keyboard.press('Enter');
	await expect(demo).toContainText('Selected 2028-08-29');
});

test('calendar jump controls retain their native label width on narrow screens', async ({
	page
}) => {
	await page.setViewportSize({ width: 320, height: 800 });
	await visit(page, '/components/calendar');
	const demo = page.locator('.demo');
	await demo.getByRole('checkbox').check();
	await page.evaluate(() => document.fonts.ready);
	const year = demo.getByLabel('Select a year');
	await year.selectOption('2025');
	const results = await demo.locator('[data-calendar-header] select').evaluateAll((selects) =>
		selects.map((select) => {
			// A native select can truncate the selected text while scrollWidth still fits.
			const probe = select.cloneNode(true) as HTMLSelectElement;
			probe.style.cssText =
				'position:absolute;visibility:hidden;inline-size:max-content;max-inline-size:none';
			select.after(probe);
			const clipped = select.clientWidth + 1 < probe.clientWidth;
			probe.remove();
			return clipped;
		})
	);
	expect(results).toEqual([false, false]);
	expect(await demo.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});
