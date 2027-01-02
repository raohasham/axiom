import { test, expect } from '@playwright/test';

for (const path of ['/', '/ssr.html']) {
	test(
		'external checkbox group honors successful controls, owner changes and canceled resets on ' +
			path,
		async ({ page }) => {
			test.setTimeout(60000);
			await page.goto(path);
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			const group = page.getByRole('group', { name: /Notifications/ });
			const sms = group.getByRole('checkbox', { name: /SMS mobile/ });
			const news = group.getByRole('checkbox', { name: /News weekly/ });
			const alerts = group.getByRole('checkbox', { name: /Alerts daily/ });
			const entries = (id = 'updates') =>
				page
					.locator('#' + id)
					.evaluate((el: HTMLFormElement) => new FormData(el).getAll('messages'));
			const valid = () =>
				page.locator('#updates').evaluate((el: HTMLFormElement) => el.checkValidity());
			await expect(group).toHaveAccessibleName(/Choose one/);
			await expect(sms).toBeDisabled();
			await expect(sms).toBeChecked();
			await expect(group.locator('[kind], [hidden]')).toHaveCount(0);
			expect(await entries()).toEqual(['news']);
			await news.press('Space');
			expect(await valid()).toBe(false);
			await expect(group.getByRole('alert')).toHaveText('Choose a channel.');
			await expect(news).toHaveAccessibleDescription('Choose a channel.');
			await page.getByLabel('Pause messages').check();
			await expect(alerts).toBeDisabled();
			expect(await valid()).toBe(true);
			await page.getByLabel('Pause messages').uncheck();
			await alerts.check();
			await expect(group.getByRole('alert')).toHaveCount(0);
			expect(await entries()).toEqual(['alerts']);
			await page.getByLabel('Server error').check();
			await expect(group).toHaveAccessibleDescription('Please update your account.');
			await page.getByLabel('Server error').uncheck();
			await page.getByLabel('Cancel reset').check();
			await page.getByText('Reset messages').click();
			await expect(page.locator('#preferences')).toHaveText('sms,alerts');
			await expect(page.locator('#edits')).toHaveText('2');
			await page.getByLabel('Cancel reset').uncheck();
			await page.getByLabel('Move to another form').check();
			await page.getByText('Reset messages').click();
			expect(await entries()).toEqual([]);
			expect(await entries('other')).toEqual(['alerts']);
			await page.locator('#other').evaluate((el: HTMLFormElement) => el.reset());
			await expect(news).toBeChecked();
			await expect(alerts).not.toBeChecked();
			await expect(page.locator('#preferences')).toHaveText('sms,news');
			await expect(page.locator('#edits')).toHaveText('3');
		}
	);
}
