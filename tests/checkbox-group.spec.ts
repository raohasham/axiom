import { test, expect } from '@playwright/test';
import { visit } from './visit.js';
import AxeBuilder from '@axe-core/playwright';

test('checkbox group validates the group once, submits repeated names and resets by keyboard', async ({
	page,
	browserName
}) => {
	test.setTimeout(60000);
	const response = await visit(page, '/components/checkbox-group');
	expect(await response?.text()).toContain('data-ax="checkbox-group"');
	const demo = page.locator('.demo');
	const group = demo.getByRole('group', { name: /Delivery channels/ });
	const email = group.getByRole('checkbox', { name: /Email/ });
	const app = group.getByRole('checkbox', { name: /In-app/ });
	await expect(group).toHaveAccessibleDescription(/Choose how/);
	await expect(email).toBeChecked();
	await expect(group.getByRole('checkbox', { name: /SMS/ })).toBeDisabled();
	await email.press('Space');
	await demo.getByText('Apply').press('Enter');
	await expect(email).toBeFocused();
	await expect(group.getByRole('alert')).toHaveText('Select at least one option.');
	await expect(group).toHaveAccessibleDescription(/Select at least one option/);
	await expect(email).toHaveAttribute('aria-invalid', 'true');
	await expect(app).toHaveAttribute('aria-invalid', 'true');
	if (browserName === 'chromium') {
		const violations = (
			await new AxeBuilder({ page })
				.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
				.analyze()
		).violations;
		expect(violations.map((rule) => [rule.id, rule.nodes[0].failureSummary])).toEqual([]);
	}
	await app.press('Space');
	await expect(group.getByRole('alert')).toHaveCount(0);
	await email.press('Space');
	await demo.getByText('Apply').press('Enter');
	await expect(demo.getByRole('status')).toHaveText('Selected Email and In-app');
	expect(
		await demo
			.locator('form')
			.evaluate((el) => new FormData(el as HTMLFormElement).getAll('channel'))
	).toEqual(['email', 'app']);
	await demo.getByText('Reset').press('Enter');
	await expect(email).toBeChecked();
	await expect(app).not.toBeChecked();
	await expect(demo.getByRole('status')).toHaveCount(0);
});
