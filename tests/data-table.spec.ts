import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { visit } from './visit.js';

test('keyboard row selection respects page boundaries, locked rows and sorted identities', async ({
	page,
	browserName
}) => {
	test.setTimeout(60000);
	const response = await visit(page, '/components/data-table');
	expect(await response?.text()).toContain('Select Website');
	const demo = page.locator('.demo');
	const table = demo.getByRole('table', { name: 'Project usage' });
	const all = table.getByRole('checkbox', { name: 'Select all available rows on this page' });
	const row = (name: string) =>
		table.getByRole('checkbox', { name: 'Select ' + name, exact: true });
	const next = demo.getByRole('button', { name: 'Next', exact: true });
	const previous = demo.getByRole('button', { name: 'Previous', exact: true });
	const status = demo.locator('[data-ax="table-controls"] > [role="status"]');
	await expect(previous).toBeDisabled();
	await expect(row('API')).toBeDisabled();
	await row('Website').press('Space');
	await expect(all).toBeChecked({ indeterminate: true });
	await expect(status).toHaveText('1 selected');
	await all.press('Space');
	await expect(all).toBeChecked();
	await expect(row('API')).not.toBeChecked();
	await expect(status).toHaveText('2 selected');
	await next.press('Enter');
	await expect(next).toBeFocused();
	await expect(demo).toContainText('Page 2 of 3');
	await expect(all).not.toBeChecked();
	await row('Mobile').press('Space');
	await expect(all).toBeChecked({ indeterminate: true });
	await next.press('Enter');
	await expect(next).toBeFocused();
	await expect(next).toBeDisabled();
	await expect(table.locator('tbody tr')).toHaveCount(1);
	await expect(row('Store')).not.toBeChecked();
	await previous.press('Enter');
	await expect(row('Mobile')).toBeChecked();
	await all.press('Space');
	await expect(status).toHaveText('5 selected');
	await all.press('Space');
	await expect(status).toHaveText('2 selected');
	await table.getByRole('button', { name: 'Visits' }).press('Enter');
	await expect(demo).toContainText('Page 1 of 3');
	await expect(table.locator('tbody tr').first()).toContainText('API');
	await expect(all).not.toBeChecked();
	await next.press('Enter');
	await expect(row('Website')).toBeChecked();
	await expect(row('Mobile')).not.toBeChecked();
	await expect(all).toBeChecked({ indeterminate: true });
	await demo.getByRole('checkbox', { name: 'Show status' }).uncheck();
	await expect(table.getByRole('columnheader', { name: 'Status' })).toHaveCount(0);
	await expect(row('Website')).toBeChecked();
	if (browserName === 'chromium') {
		const { violations } = await new AxeBuilder({ page })
			.include('.demo')
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect(violations.map((rule) => [rule.id, rule.nodes[0].failureSummary])).toEqual([]);
	}
});
