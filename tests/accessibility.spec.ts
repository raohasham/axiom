import { test, expect } from '@playwright/test';
import { visit } from './visit.js';
import AxeBuilder from '@axe-core/playwright';

test('tag validation requires submitted tags and respects IME, cancellation and form resets', async ({
	page
}) => {
	await visit(page, '/components/tag-input');
	const input = page.locator('.demo').getByRole('textbox');
	await input.press('Backspace');
	await input.press('Backspace');
	await input.fill('draft');
	await expect(input).toHaveAccessibleDescription(/Press Enter/);
	await expect(page.locator('.demo [role=status]')).toHaveText('UI removed');
	const valid = () => input.evaluate((el: HTMLInputElement) => el.form!.checkValidity());
	expect(await valid()).toBe(false);
	await input.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
	await expect(input).toHaveValue('draft');
	await input.press(',');
	expect(await valid()).toBe(true);
	await expect(page.getByLabel('Remove draft')).toBeVisible();
	await input.evaluate((el: HTMLInputElement) => {
		el.form!.addEventListener('reset', (e) => e.preventDefault(), { once: true });
		el.form!.reset();
	});
	await expect(page.getByLabel('Remove draft')).toBeVisible();
	await input.fill('uncommitted');
	await input.evaluate((el: HTMLInputElement) => el.form!.reset());
	await expect(input).toHaveValue('');
	await expect(page.getByLabel('Remove UI')).toBeVisible();
	expect(
		await input.evaluate((el: HTMLInputElement) => new FormData(el.form!).getAll('topics'))
	).toEqual(['UI', 'Svelte']);
});

test('reduced motion, forced colors and keyboard scrolling', async ({ page, browserName }) => {
	await page.emulateMedia({
		reducedMotion: 'reduce',
		...(browserName === 'chromium' ? { forcedColors: 'active' } : {})
	});
	await visit(page, '/components/spinner');
	await expect(page.locator('.demo [data-ax=spinner]').first()).toHaveCSS('animation-name', 'none');
	await visit(page, '/components/virtual-list');
	const list = page.getByRole('region', { name: 'Customers' });
	await expect(list).toHaveAttribute('tabindex', '0');
	await list.press('End');
	await expect(list.getByText('Customer 10000', { exact: true })).toBeVisible();
	await visit(page, '/components/switch');
	const toggle = page.getByRole('switch', { name: 'Email alerts' });
	if (browserName === 'chromium') await expect(toggle).toHaveCSS('appearance', 'auto');
	await toggle.press('Space');
	await expect(toggle).not.toBeChecked();
});

test('date picker dialogs are named and search results work with the keyboard', async ({
	page
}) => {
	for (const [slug, label] of [
		['date-picker', 'Choose due date'],
		['date-range-picker', 'Choose stay dates']
	]) {
		await visit(page, '/components/' + slug);
		const trigger = page.getByRole('button', { name: 'Open calendar' });
		await trigger.press('Enter');
		await expect(page.getByRole('dialog', { name: label })).toBeVisible();
		await page.keyboard.press('Escape');
		await expect(trigger).toBeFocused();
	}
	await visit(page, '/');
	const quick = page.getByRole('button', { name: 'Quick search' });
	await quick.press('Enter');
	const dialog = page.getByRole('dialog');
	const list = dialog.getByRole('listbox');
	await expect(list).toHaveAttribute('tabindex', '0');
	await list.press('ArrowDown');
	await expect(dialog.getByRole('option', { selected: true })).toHaveCount(1);
	await page.keyboard.press('Escape');
	await expect(quick).toBeFocused();
});

test('quick search, pickers and empty comboboxes pass open-state WCAG checks', async ({
	page,
	browserName
}) => {
	test.skip(browserName !== 'chromium', 'Axe runs once in Chromium');
	test.setTimeout(120000);
	for (const slug of ['date-picker', 'date-range-picker', 'combobox', 'quick']) {
		await visit(page, slug === 'quick' ? '/' : '/components/' + slug);
		if (slug === 'quick') await page.getByLabel('Quick search').click();
		else if (slug === 'combobox') {
			await page.getByRole('combobox').fill('unmatched');
			await expect(page.getByRole('status')).toHaveText('No results');
			await expect(page.getByRole('option', { name: 'No results' })).toHaveAttribute(
				'aria-disabled',
				'true'
			);
		} else await page.getByLabel('Open calendar').click();
		if (slug !== 'combobox') await expect(page.getByRole('dialog')).toBeVisible();
		const result = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect
			.soft(
				result.violations.map((rule) => [rule.id, rule.nodes[0].failureSummary]),
				slug
			)
			.toEqual([]);
	}
});
