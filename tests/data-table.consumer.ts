import { test, expect } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	test(
		'server pagination preserves order, disabled IDs and off-page selection on ' + path,
		async ({ page }) => {
			await page.goto(path);
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			const table = page.getByRole('table', { name: 'Server tasks' });
			const header = table.getByLabel('Toggle page');
			const nav = page.getByRole('navigation', { name: 'Server tasks pages' });
			const selected = page.locator('#task-state');
			await expect(table.getByLabel('Choose task 2')).toBeChecked();
			await expect(table.getByLabel('Choose task 2')).toBeDisabled();
			await expect(header).not.toBeChecked();
			await header.check();
			await expect(selected).toHaveText('2,4/1');
			await header.uncheck();
			await expect(selected).toHaveText('2/2');
			await nav.getByText('Forward').click();
			await expect(table.locator('tbody tr')).toHaveCount(2);
			await table.getByLabel('Choose task 3').check();
			await expect(header).toBeChecked({ indeterminate: true });
			await table.getByRole('button', { name: 'Task' }).click();
			await expect(nav).toContainText('Page 1 of 2');
			await expect(table.locator('tbody tr').first()).toContainText('Task 4');
			await expect(selected).toHaveText('2,3/3');
			await page.getByText('Filter tasks').click();
			await expect(header).toBeDisabled();
			await expect(table.getByText('No tasks yet')).toHaveAttribute('colspan', '2');
			await expect(nav.getByText('Forward')).toBeDisabled();
			await expect(selected).toHaveText('2,3/3');
		}
	);
}
