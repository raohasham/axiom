import { test, expect, type Page } from '@playwright/test';

async function setup(page: Page, virtual: boolean) {
	await page.goto('/ssr.html');
	await expect(page.locator('[data-ready=true]')).toBeVisible();
	if (virtual) await page.getByLabel('Virtual', { exact: true }).check();
	const form = page.locator('#letters');
	const control = (name: string) => form.getByRole('combobox', { name, exact: true });
	const option = (name: string) => page.getByRole('listbox').getByRole('option', { name });
	const values = (name: string) =>
		form.evaluate(
			(node: HTMLFormElement, key) => new FormData(node).getAll(key),
			name.toLowerCase()
		);
	const reset = (cancel = false) =>
		form.evaluate((node: HTMLFormElement, prevent) => {
			if (prevent) node.addEventListener('reset', (e) => e.preventDefault(), { once: true });
			node.reset();
		}, cancel);
	return { control, option, values, reset, events: page.locator('#events') };
}

for (const virtual of [false, true]) {
	const mode = virtual ? 'virtual' : 'ordinary';
	test(mode + ' popups respect inherited disabled state and the first legend', async ({ page }) => {
		const { control, option, values, events } = await setup(page, virtual);
		const toggle = () => page.getByRole('button', { name: 'Toggle saving' }).dispatchEvent('click');
		for (const name of ['Single', 'Multiple', 'Local', 'Remote']) {
			const trigger = control(name);
			if (name === 'Local' || name === 'Remote') await trigger.fill('Br');
			else await trigger.press('ArrowDown');
			await expect(option('Bravo')).toBeVisible();
			await toggle();
			await expect(trigger).toBeDisabled();
			await expect(trigger).toHaveAttribute('aria-expanded', 'false');
			await expect(page.getByRole('listbox')).toHaveCount(0);
			expect(await values(name)).toEqual([]);
			await toggle();
			await expect(trigger).toBeEnabled();
			expect(await values(name)).toEqual(['a']);
			await expect(events).toHaveText('0');
		}

		await toggle();
		const exception = control('Exception');
		await expect(exception).toBeEnabled();
		await exception.press('ArrowDown');
		await option('Bravo').click();
		expect(await values('exception')).toEqual(['b']);
	});

	test(mode + ' prevents a selection before disabled mutations are delivered', async ({ page }) => {
		const { control, option, values, events } = await setup(page, virtual);
		for (const name of ['Single', 'Multiple', 'Local', 'Remote']) {
			const trigger = control(name);
			if (name === 'Local' || name === 'Remote') await trigger.fill('Br');
			else await trigger.press('ArrowDown');
			const row = option('Bravo');
			await expect(row).toBeVisible();
			await row.evaluate((node: HTMLElement) => {
				document.querySelector<HTMLFieldSetElement>('#saving')!.disabled = true;
				node.dispatchEvent(
					new PointerEvent('pointerup', { bubbles: true, pointerType: 'mouse', button: 0 })
				);
				node.click();
			});
			await expect(trigger).toHaveAttribute('aria-expanded', 'false');
			await page
				.locator('#saving')
				.evaluate((node: HTMLFieldSetElement) => (node.disabled = false));
			expect(await values(name)).toEqual(['a']);
			await expect(events).toHaveText('0');
		}
	});

	test(
		mode + ' reset discards an open search only when accepted and aborts pending work',
		async ({ page }) => {
			const { control, option, values, reset, events } = await setup(page, virtual);
			for (const name of ['Local', 'Remote']) {
				const input = control(name);
				await input.fill('Ch');
				await expect(option('Charlie')).toBeVisible();
				await reset(true);
				await expect(input).toHaveValue('Ch');
				await expect(option('Charlie')).toBeVisible();
				await reset();
				await expect(input).toHaveValue('Alpha');
				await expect(input).toHaveAttribute('aria-expanded', 'false');
				await expect(input).not.toHaveAttribute('aria-activedescendant', /.+/);
				await expect(page.getByRole('listbox')).toHaveCount(0);
				await input.press('Enter');
				expect(await values(name)).toEqual(['a']);
				await expect(input).toHaveValue('Alpha');
				await expect(events).toHaveText('0');
			}

			const remote = control('Remote');
			const request = page.locator('#request');
			await remote.fill('slow');
			await expect(request).toHaveText('loading');
			await reset();
			await expect(request).toHaveAttribute('data-aborted', 'true');
			await expect(request).toHaveText('idle');
			await expect(remote).toHaveValue('Alpha');
			await expect(remote).toHaveAttribute('aria-expanded', 'false');
			await expect(page.getByRole('listbox')).toHaveCount(0);
			expect(await values('remote')).toEqual(['a']);
			await expect(events).toHaveText('0');
		}
	);
}
