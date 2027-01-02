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
