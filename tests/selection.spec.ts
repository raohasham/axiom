import { test, expect, type Locator, type Page } from '@playwright/test';
import { visit } from './visit.js';
import AxeBuilder from '@axe-core/playwright';

async function largeList(page: Page, slug: string) {
	await visit(page, '/components/' + slug);
	const demo = page.locator('.demo');
	await demo.getByRole('checkbox').check();
	return demo.getByRole('combobox');
}

async function activeOption(control: Locator, name: string, position: number, size = 10000) {
	await expect
		.poll(() =>
			control.evaluate((el) => {
				const option = document.getElementById(el.getAttribute('aria-activedescendant') ?? '');
				if (!option) return null;
				const rect = option.getBoundingClientRect();
				const viewport = option.closest('[data-part="virtual-viewport"]')!.getBoundingClientRect();
				return [
					option.textContent?.trim(),
					Number(option.getAttribute('aria-posinset')),
					Number(option.getAttribute('aria-setsize')),
					rect.top >= viewport.top - 1 && rect.bottom <= viewport.bottom + 1,
					document.getElementById(el.getAttribute('aria-controls') ?? '')?.contains(option)
				];
			})
		)
		.toEqual([name, position, size, true, true]);
}

test('virtual select navigates across the complete collection, with valid focus and a bounded DOM', async ({
	page
}) => {
	const control = await largeList(page, 'select');
	await control.press('Enter');
	await activeOption(control, 'Project 6000', 6000);
	await expect(control).toBeFocused();
	await control.press('End');
	await activeOption(control, 'Project 10000', 10000);
	await page
		.getByRole('option', { name: 'Project 9995', exact: true })
		.dispatchEvent('pointermove', { pointerType: 'mouse', movementX: 0, movementY: 0 });
	await activeOption(control, 'Project 10000', 10000);
	await control.press('ArrowUp');
	await activeOption(control, 'Project 9998', 9998);
	await control.press('Home');
	await activeOption(control, 'Project 1', 1);
	await control.press('ArrowUp');
	await activeOption(control, 'Project 10000', 10000);
	await control.pressSequentially('zen');
	await activeOption(control, 'Zenith', 5001);
	expect(await page.getByRole('option').count()).toBeLessThanOrEqual(14);
	await control.press('Enter');
	await expect(control).toHaveText('Zenith');
	await expect(page.locator('[name=project]')).toHaveValue('5001');
	await expect(control).not.toHaveAttribute('aria-activedescendant');
	await expect(control).toBeFocused();
	await control.press('Space');
	await activeOption(control, 'Zenith', 5001);
	await page.locator('[data-part="virtual-viewport"]').evaluate((el) => (el.scrollTop = 0));
	await expect(page.getByRole('option', { name: 'Project 1', exact: true })).toBeVisible();
	await expect(page.getByRole('option', { name: 'Zenith' })).toHaveCount(1);
	await page.getByRole('option', { name: 'Project 1', exact: true }).click();
	await expect(control).toHaveText('Project 1');
	await expect(control).toBeFocused();
});

test('editable virtual results support filtering, cancel, no matches and page navigation', async ({
	page
}) => {
	const input = await largeList(page, 'combobox');
	await input.press('ArrowDown');
	await activeOption(input, 'Customer 1', 1);
	await input.press('PageDown');
	await activeOption(input, 'Customer 6', 6);
	await input.fill('Customer 9999');
	await activeOption(input, 'Customer 9999', 1, 1);
	await input.press('Enter');
	await expect(page.locator('[name=customer]')).toHaveValue('9999');
	await input.press('ArrowDown');
	await activeOption(input, 'Customer 9999', 9999);
	await input.fill('no matches');
	await expect(page.getByRole('status')).toHaveText('No results');
	await expect(input).not.toHaveAttribute('aria-activedescendant');
	await input.press('Escape');
	await expect(input).toHaveValue('Customer 9999');
	await input.fill('customer 10');
	await activeOption(input, 'Customer 10', 1, 112);
	await input.press('Home');
	await expect(input).toHaveValue('customer 10');
	await input.press('Escape');
	await expect(input).toHaveValue('Customer 9999');
});

test('open virtual listboxes expose valid ARIA and readable options', async ({
	page,
	browserName
}) => {
	test.skip(browserName !== 'chromium', 'Axe runs once in Chromium');
	for (const slug of ['select', 'combobox']) {
		const control = await largeList(page, slug);
		await control.press('ArrowDown');
		await expect(page.getByRole('listbox')).toBeVisible();
		const result = await new AxeBuilder({ page })
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect
			.soft(
				result.violations.map((v) => [v.id, v.nodes[0].failureSummary]),
				slug
			)
			.toEqual([]);
	}
});

test('multi-select preserves selections, form entries and focus with either renderer', async ({
	page
}) => {
	for (const virtual of [false, true]) {
		await visit(page, '/components/multi-select');
		const demo = page.locator('.demo');
		if (virtual) await demo.getByRole('checkbox').check();
		const control = demo.getByRole('combobox', { name: 'Projects' });
		await expect(control).toHaveAccessibleDescription('1 selected');
		await control.press('Enter');
		const list = page.getByRole('listbox');
		await expect(list).toHaveAttribute('aria-multiselectable', 'true');
		await control.press('Home');
		await control.press('ArrowDown');
		await control.press('Space');
		await expect(list.getByRole('option', { name: /Design/ })).toHaveAttribute(
			'aria-selected',
			'true'
		);
		await expect(list.getByRole('option', { name: /Archive/ })).toHaveAttribute(
			'aria-disabled',
			'true'
		);
		await control.press('Escape');
		await expect(control).toBeFocused();
		const entries = () =>
			demo
				.locator('form')
				.evaluate((form) => new FormData(form as HTMLFormElement).getAll('projects'));
		expect(await entries()).toEqual(['docs', 'design']);
		await demo.getByRole('button', { name: 'Remove Docs' }).press('Enter');
		await expect(control).toBeFocused();
		await demo.getByRole('button', { name: 'Remove Design' }).click();
		await expect(control).toHaveText('Choose projects');
		expect(await entries()).toEqual([]);
	}
});
