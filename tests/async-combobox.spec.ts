import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { visit } from './visit.js';

async function directory(page: Page, virtual = false) {
	const response = await visit(page, '/components/async-combobox');
	expect(await response?.text()).toContain('value="Mina Park"');
	const demo = page.locator('.demo');
	if (virtual) await demo.getByLabel('Virtualize options').check();
	const input = demo.getByRole('combobox', { name: 'Assignee' });
	const status = demo.getByRole('status');
	const list = page.getByRole('listbox', { name: 'Assignee' });
	const entry = () =>
		demo
			.locator('form')
			.evaluate((form) => new FormData(form as HTMLFormElement).getAll('assignee'));
	return { demo, input, status, list, entry };
}

for (const virtual of [false, true]) {
	test(
		'remote results preserve rank, selection and submitted IDs with virtual=' + virtual,
		async ({ page }) => {
			const { input, list, status, entry } = await directory(page, virtual);
			await expect(input).toHaveValue('Mina Park');
			await expect(input).toHaveAccessibleDescription(/Search by name or team/);
			await input.fill('s');
			await expect(status).toHaveText('Type at least two characters');
			await input.fill(' Support ');
			await expect(status).toHaveText('3 results');
			await expect(list.getByRole('option')).toHaveCount(3);
			await expect(list.getByRole('option').first()).toHaveAttribute('aria-disabled', 'true');
			await expect(list.locator('[data-highlighted]')).toContainText('Ari Kim');
			await expect(list.locator('[team]')).toHaveCount(0);
			await input.press('ArrowDown');
			await expect(list.locator('[data-highlighted]')).toContainText('Jo Evans');
			await input.press('Enter');
			await expect(input).toBeFocused();
			await expect(input).toHaveValue('Jo Evans');
			expect(await entry()).toEqual(['j4']);
			await input.fill('Design');
			await expect(status).toHaveText('2 results');
			await expect(list).not.toContainText('Jo Evans');
			expect(await entry()).toEqual(['j4']);
			await input.press('Escape');
			await expect(input).toHaveValue('Jo Evans');
			await input.press('ArrowDown');
			await expect(status).toHaveText('Type at least two characters');
			await input.fill('no matches');
			await expect(status).toHaveText('No results');
			await expect(input).not.toHaveAttribute('aria-activedescendant');
			await input.press('Enter');
			await expect(list).toBeVisible();
			await input.press('Tab');
			await expect(input).toHaveValue('Jo Evans');
			expect(await entry()).toEqual(['j4']);
		}
	);
}

test('loading, failure and keyboard retry keep the same query and committed value', async ({
	page
}) => {
	const { input, demo, list, status, entry } = await directory(page);
	await demo.getByLabel('Fail next search').check();
	await input.fill('Ari');
	await expect(status).toContainText('Press Enter to retry');
	await expect(list).toHaveAttribute('data-load-state', 'error');
	await expect(input).toHaveValue('Ari');
	expect(await entry()).toEqual(['m1']);
	await input.press('Enter');
	await expect(status).toHaveText('1 result');
	await expect(list).toHaveAttribute('data-load-state', 'ready');
	await list.getByRole('option', { name: /Ari Kim/ }).click();
	await expect(input).toHaveValue('Ari Kim');
	expect(await entry()).toEqual(['a3']);
});

test('cancels pending edits and ignores late results even if the loader ignores abort', async ({
	page
}) => {
	await page.clock.install({ time: new Date('2026-02-02T12:00:00Z') });
	const { input, list, status, demo, entry } = await directory(page, true);
	await demo.getByLabel('Fail next search').check();
	await page.clock.pauseAt(new Date('2026-02-02T12:05:00Z'));
	// Firefox's fill() completes its own composition. Keep this edit uncommitted.
	await input.focus();
	await input.dispatchEvent('compositionstart');
	await input.evaluate((element: HTMLInputElement) => {
		element.value = 'Design';
		element.dispatchEvent(
			new InputEvent('input', {
				bubbles: true,
				data: 'Design',
				inputType: 'insertCompositionText',
				isComposing: true
			})
		);
	});
	await page.clock.runFor(500);
	await expect(demo.getByLabel('Fail next search')).toBeChecked();
	await input.dispatchEvent('compositionend');
	await page.clock.runFor(200);
	await input.fill('su');
	await page.clock.runFor(200);
	await expect(demo.getByLabel('Fail next search')).toBeChecked();
	await expect(list).toHaveAttribute('aria-busy', 'true');
	await expect(status).toHaveText('Loading…');
	await input.press('Enter');
	await page.clock.runFor(100);
	await expect(demo.getByLabel('Fail next search')).not.toBeChecked();
	await input.fill('Design');
	await page.clock.runFor(500);
	await expect(status).toHaveText('2 results');
	await page.clock.runFor(500);
	await expect(status).toHaveText('2 results');
	await expect(list).not.toHaveAttribute('aria-busy', 'true');
	await input.fill('su');
	await expect(input).not.toHaveAttribute('aria-activedescendant');
	await page.clock.runFor(300);
	await input.fill('Ari');
	await page.clock.runFor(1100);
	await expect(status).toHaveText('1 result');
	await expect(list).toContainText('Ari Kim');
	await input.fill('Support');
	await page.clock.runFor(300);
	await input.press('Escape');
	await page.clock.runFor(1000);
	await expect(input).toHaveValue('Mina Park');
	await expect(list).toHaveCount(0);
	await expect(status).toBeEmpty();
	expect(await entry()).toEqual(['m1']);
});

test('remote error and loaded states have accessible markup', async ({ page, browserName }) => {
	test.skip(browserName !== 'chromium', 'Axe runs once in Chromium');
	test.setTimeout(90000);
	const { input, demo, list } = await directory(page, true);
	await demo.getByLabel('Fail next search').check();
	await input.fill('Support');
	for (const state of ['error', 'ready']) {
		if (state === 'ready') await input.press('Enter');
		await expect(list).toHaveAttribute('data-load-state', state);
		const result = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect
			.soft(
				result.violations.map((v) => [v.id, v.nodes[0].failureSummary]),
				state
			)
			.toEqual([]);
	}
});

test('a required remote field validates only committed records and lets the form owner clear it', async ({
	page
}) => {
	const { demo, input, status, entry } = await directory(page);
	const valid = () =>
		demo.locator('form').evaluate((el) => (el as HTMLFormElement).checkValidity());
	await expect(input).toHaveAttribute('aria-required', 'true');
	await demo.getByRole('button', { name: 'Clear assignee' }).click();
	await expect(input).toBeFocused();
	await expect(input).toHaveValue('');
	await expect(input).toHaveAccessibleDescription(/Choose an assignee/);
	await expect(input).toHaveAttribute('aria-invalid', 'true');
	await input.fill('Ari');
	await expect(status).toHaveText('1 result');
	expect(await valid()).toBe(false);
	expect(await entry()).toEqual(['']);
	await input.press('Enter');
	await expect(input).toHaveValue('Ari Kim');
	expect(await valid()).toBe(true);
	await expect(input).not.toHaveAttribute('aria-invalid', 'true');
	expect(await entry()).toEqual(['a3']);
	await input.fill('Ari');
	await expect(status).toHaveText('1 result');
	await input.press('Enter');
	await expect(input).toHaveValue('Ari Kim');
	expect(await entry()).toEqual(['a3']);
});
