import { test, expect, type Page } from '@playwright/test';
import { ready, visit } from './visit.js';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync } from 'node:fs';

async function example(page: Page, slug: string) {
	await visit(page, '/components/' + slug);
	const demo = page.locator('[data-demo="' + slug + '"]');
	await expect(demo).toBeVisible();
	return demo;
}
test('each catalog entry has a prerendered example and the example can hydrate', async ({
	page
}) => {
	test.setTimeout(360000);
	const errors: string[] = [];
	page.on('response', (response) => {
		if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
	});
	page.on('pageerror', (error) => errors.push(page.url() + ' ' + error.message));
	page.on('console', (msg) => {
		if (/hydration_|hydration mismatch|https:\/\/svelte.dev\/e\//i.test(msg.text()))
			errors.push(page.url() + ' ' + msg.text());
	});
	await visit(page, '/components');
	const links = await page
		.locator('.caption')
		.evaluateAll((links) => links.map((a) => a.getAttribute('href')!));
	expect(new Set(links).size).toBe(
		readdirSync('src/examples').filter((n) => n.endsWith('.svelte')).length
	);
	for (const href of links) {
		const response = await visit(page, href);
		expect(response?.status(), href).toBe(200);
		expect(await response?.text(), href).toContain('data-demo=');
		await expect(page.locator('main pre code'), href).toContainText('@raohasham/axiom-ui');
		await expect(page.locator('main .demo'), href).toBeVisible();
	}
	expect(errors).toEqual([]);
});
test('catalog filtering, layout, theme persistence and keyboard search', async ({ page }) => {
	await visit(page, '/components');
	await page.getByLabel('Filter components').fill('range slider');
	await expect(page.locator('.caption')).toHaveCount(1);
	await page.getByLabel('List view').click();
	await expect(page.locator('.tiles')).toHaveClass(/list/);
	await page.getByLabel('Dark theme').click();
	await page.reload();
	await ready(page);
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await page.keyboard.press('Control+k');
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	await dialog.locator('input').fill('virtual list');
	await dialog.getByRole('option', { name: /Virtual List/ }).click();
	await expect(page).toHaveURL(/virtual-list$/);
});
test('native controls support space and associating dynamic errors', async ({ page }) => {
	const demo = await example(page, 'field');
	const input = demo.getByRole('textbox', { name: 'Username' });
	await input.fill('x');
	await expect(input).toHaveAttribute('aria-invalid', 'true');
	await expect(input).toHaveAccessibleDescription('At least 3 characters Username is too short');
	await input.fill('Taylor');
	await expect(input).toHaveAccessibleDescription('At least 3 characters');
	const toggle = (await example(page, 'switch')).getByRole('switch', { name: 'Email alerts' });
	await expect(toggle).toBeChecked();
	await toggle.press('Space');
	await expect(toggle).not.toBeChecked();
});
test('dialog traps focus, closes on Escape and restores trigger focus', async ({ page }) => {
	const demo = await example(page, 'dialog');
	const trigger = demo.getByRole('button', { name: 'Edit profile' });
	await trigger.click();
	const dialog = page.getByRole('dialog', { name: 'Edit profile' });
	await expect(dialog).toBeVisible();
	for (let i = 0; i < 4; i++) {
		await page.keyboard.press('Tab');
		await expect(dialog.locator(':focus')).toHaveCount(1);
	}
	await page.keyboard.press('Escape');
	await expect(dialog).toHaveCount(0);
	await expect(trigger).toBeFocused();
});
test('tag input ignores duplicate values and removes by keyboard', async ({ page }) => {
	const demo = await example(page, 'tag-input');
	const input = demo.getByRole('textbox');
	for (const value of ['  alpha ', 'alpha']) {
		await input.fill(value);
		await input.press('Enter');
	}
	await expect(demo.locator('input[type=hidden]')).toHaveCount(3);
	await expect(demo.getByRole('button', { name: 'Remove alpha' })).toBeVisible();
	await input.press('Backspace');
	await expect(demo.locator('input[type=hidden]')).toHaveCount(2);
	await demo.getByRole('button', { name: 'Remove UI' }).click();
	await expect(input).toBeFocused();
	const submitted = await demo
		.locator('form')
		.evaluate((form) => new FormData(form as HTMLFormElement).getAll('topics'));
	expect(submitted).toEqual(['Svelte']);
});
test('table sort cycle and virtual window after a long scroll', async ({ page }) => {
	const table = await example(page, 'data-table');
	const sort = table.getByRole('button', { name: 'Visits' });
	for (const first of ['API', 'Docs', 'Website']) {
		await sort.click();
		await expect(table.locator('tbody tr').first()).toContainText(first);
	}
	const list = await example(page, 'virtual-list');
	await expect(list.getByRole('listitem')).toHaveCount(9);
	await list.getByRole('region').evaluate((el) => (el.scrollTop = el.scrollHeight));
	await expect(list.getByText('Customer 10000', { exact: true })).toBeVisible();
	expect(await list.getByRole('listitem').count()).toBeLessThanOrEqual(13);
});
test('combobox filters labels and commits selection', async ({ page }) => {
	const demo = await example(page, 'combobox');
	const input = demo.locator('input:not([type=hidden])').first();
	await input.fill('kyo');
	await expect(page.getByRole('option')).toHaveCount(1);
	await page.getByRole('option', { name: 'Kyoto' }).click();
	await expect(input).toHaveValue('Kyoto');
	await input.press('ArrowDown');
	await expect(page.getByRole('option')).toHaveCount(5);
	await input.press('Escape');
});
test('sliders respond independently to the keyboard', async ({ page }) => {
	const demo = await example(page, 'range-slider');
	const lower = demo.getByRole('slider', { name: 'Minimum distance' });
	await lower.press('ArrowRight');
	await expect(lower).toHaveAttribute('aria-valuenow', '21');
	await expect(demo.getByRole('slider', { name: 'Maximum distance' })).toHaveAttribute(
		'aria-valuenow',
		'70'
	);
});
test('mobile navigation and demos fit a small screen', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 780 });
	await visit(page, '/components');
	await page.getByLabel('Open navigation').click();
	await page.getByRole('dialog').getByRole('link', { name: 'Button', exact: true }).click();
	await expect(page).toHaveURL(/button$/);
	for (const path of ['/', '/components/calendar', '/components/data-table', '/guides/theming']) {
		await visit(page, path);
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth),
			path
		).toBeLessThanOrEqual(375);
	}
});
test('no serious or critical automated accessibility violations in core views', async ({
	page
}) => {
	test.setTimeout(60000);
	for (const path of [
		'/',
		'/components',
		'/components/field',
		'/components/dialog',
		'/components/data-table',
		'/components/slider'
	]) {
		await visit(page, path);
		if (path === '/components/dialog')
			await page.getByRole('button', { name: 'Edit profile' }).click();
		const result = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect
			.soft(
				result.violations
					.filter((v) => v.impact === 'critical' || v.impact === 'serious')
					.map((v) => [v.id, v.nodes.map((n) => n.target)]),
				path
			)
			.toEqual([]);
	}
});

test('select snippets keep metadata available without leaking it to the DOM', async ({ page }) => {
	const demo = await example(page, 'select');
	const trigger = demo.getByLabel('Framework');
	await trigger.click();
	const react = page.getByRole('option', { name: /React/ });
	await expect(react).toContainText('JSX');
	expect(await react.getAttribute('language')).toBeNull();
	await expect(page.getByRole('option', { name: /Angular/ })).toHaveAttribute(
		'aria-disabled',
		'true'
	);
	await react.click();
	await expect(trigger).toContainText('React');
	await expect(demo.locator('[name="framework"]')).toHaveValue('react');
});

test('combobox restores the committed selection after a cancelled search', async ({ page }) => {
	const demo = await example(page, 'combobox');
	const input = demo.getByRole('combobox', { name: 'City' });
	await input.pressSequentially('ber');
	await expect(page.getByRole('option')).toHaveCount(1);
	await input.press('Enter');
	await expect(input).toHaveValue('Berlin');
	await input.fill('nonexistent');
	await expect(page.getByRole('status')).toHaveText('No results');
	await input.press('Escape');
	await expect(input).toHaveValue('Berlin');
	await expect(demo.locator('[name="city"]')).toHaveValue('berlin');
});

test('tabs use arrow navigation, reset remounts the example, and toast is announced', async ({
	page
}) => {
	const demo = await example(page, 'tabs');
	const overview = demo.getByRole('tab', { name: 'Overview' });
	await overview.press('ArrowRight');
	await expect(demo.getByRole('tabpanel')).toHaveText('3 updates today');
	await page.getByRole('button', { name: 'Reset demo' }).click();
	await expect(overview).toHaveAttribute('aria-selected', 'true');
	const toast = await example(page, 'toast');
	await toast.getByText('Show toast').click();
	await expect(page.getByText('Changes saved', { exact: true })).toBeVisible();
});

test('localized calendar advances months and a drawer returns focus to its trigger', async ({
	page
}) => {
	const calendar = await example(page, 'calendar');
	await expect(calendar).toContainText('June 2026');
	await calendar.locator('[data-calendar-next-button]').click();
	await expect(calendar).toContainText('July 2026');
	const drawer = await example(page, 'drawer');
	const trigger = drawer.getByText('Preferences');
	await trigger.click();
	const dialog = page.getByRole('dialog', { name: 'Notifications' });
	await dialog.getByRole('button', { name: 'Done' }).click();
	await expect(dialog).not.toBeVisible();
	await expect(trigger).toBeFocused();
});

test('prerendered controls become interactive after delayed JavaScript', async ({ page }) => {
	const scripts = Promise.withResolvers<void>();
	await page.route('**/*.js', async (route) => {
		await scripts.promise;
		await route.continue();
	});
	const trigger = page.getByRole('button', { name: 'Open calendar' });
	try {
		await page.goto('/components/date-range-picker', { waitUntil: 'commit' });
		await expect(trigger).toBeVisible();
		await expect(page.locator('main')).not.toHaveAttribute('data-hydrated');
	} finally {
		scripts.resolve();
	}
	await ready(page);
	await trigger.press('Enter');
	await expect(page.getByRole('dialog', { name: 'Choose stay dates' })).toBeVisible();
});
