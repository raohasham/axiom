import { test, expect } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	test(
		'refs start undefined or null, receive nodes and clear on teardown on ' + path,
		async ({ page }) => {
			const errors: string[] = [];
			page.on('pageerror', (error) => errors.push(error.message));
			await page.goto(path);
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			const region = page.getByRole('region', { name: 'Binding lifecycle' });
			const count = region.locator('#ref-count');
			await expect(count).toHaveText('4');
			await region.getByText('Focus save').click();
			await expect(region.getByText('Save settings')).toBeFocused();
			await region.getByText('Focus choice').click();
			const choice = region.getByRole('combobox', { name: 'Setting choice' });
			await expect(choice).toBeFocused();
			await choice.press('ArrowDown');
			await page.getByRole('option', { name: 'Alpha', exact: true }).click();
			await region.getByLabel('Setting lookup').fill('Br');
			await page.getByRole('option', { name: 'Bravo', exact: true }).click();
			await region.getByRole('combobox', { name: 'Setting list' }).press('ArrowDown');
			await page.getByRole('option', { name: 'Charlie', exact: true }).click();
			await page.keyboard.press('Escape');
			await expect(region.locator('#ref-values')).toHaveText('a/b/c');
			const toggle = region.getByText('Toggle controls');
			await toggle.click();
			await expect(count).toHaveText('0');
			await toggle.click();
			await expect(count).toHaveText('4');
			await expect(choice).toHaveText('Alpha');
			expect(errors).toEqual([]);
		}
	);
}
