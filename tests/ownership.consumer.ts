import { expect, test, type Page } from '@playwright/test';

function snapshot(page: Page, id: string) {
	return page.locator('#' + id).evaluate((form: HTMLFormElement) => ({
		valid: form.checkValidity(),
		invalid: Array.from(form.elements)
			.filter((el) => el.matches(':invalid'))
			.map((el) => el.getAttribute('name')),
		entries: Array.from(new FormData(form))
	}));
}
const empty = { valid: true, invalid: [], entries: [] };
const required = ['manager', 'people', 'agent', 'directory'];

test('server-rendered choices validate against their external form before hydration', async ({
	browser
}) => {
	const page = await browser.newPage({ javaScriptEnabled: false });
	try {
		await page.goto('/ssr.html');
		expect((await snapshot(page, 'travel')).invalid).toEqual(required);
		expect(await snapshot(page, 'container')).toEqual(empty);
	} finally {
		await page.close();
	}
});

for (const virtual of [false, true]) {
	test(
		'external ownership follows required choices through edits, reassignment and reset, virtual=' +
			virtual,
		async ({ page }) => {
			test.setTimeout(60000);
			await page.goto(virtual ? '/' : '/ssr.html');
			await expect(page.locator('[data-ready=true]')).toBeVisible();
			if (virtual) await page.getByLabel('Virtual', { exact: true }).check();
			const fields = ['Manager', 'People', 'Agent', 'Directory entry'].map((name) =>
				page.getByRole('combobox', { name, exact: true })
			);
			const [manager, people, agent, directory] = fields;
			const owner = page.locator('#travel');
			const move = () => page.getByRole('button', { name: 'Move choices' }).dispatchEvent('click');
			const pick = async (name: string) =>
				page.getByRole('listbox').getByRole('option', { name }).click();
			expect((await snapshot(page, 'travel')).invalid).toEqual(required);
			expect(await snapshot(page, 'container')).toEqual(empty);
			await owner.evaluate((el: HTMLFormElement) => el.reportValidity());
			await expect(manager).toBeFocused();
			await move();
			expect(await snapshot(page, 'travel')).toEqual(empty);
			expect((await snapshot(page, 'alternate')).invalid).toEqual(required);
			for (const field of fields) await expect(field).toHaveAttribute('form', 'alternate');
			await manager.press('ArrowDown');
			await pick('Bravo');
			await expect(page.getByRole('listbox')).toHaveCount(0);
			await people.press('ArrowDown');
			await pick('Bravo');
			await pick('Charlie');
			await people.press('Escape');
			for (const input of [agent, directory]) {
				await expect(page.getByRole('listbox')).toHaveCount(0);
				await input.fill('Br');
				await pick('Bravo');
			}
			const submitted = {
				valid: true,
				invalid: [],
				entries: [
					['manager', 'b'],
					['people', 'b'],
					['people', 'c'],
					['agent', 'b'],
					['directory', 'b']
				]
			};
			expect(await snapshot(page, 'alternate')).toEqual(submitted);
			expect(await snapshot(page, 'container')).toEqual(empty);
			await agent.fill('Ch');
			await move();
			await page.locator('#alternate').evaluate((el: HTMLFormElement) => el.reset());
			await expect(agent).toHaveValue('Ch');
			await owner.evaluate((el: HTMLFormElement) => el.reset());
			await expect(agent).toHaveValue('Bravo');
			await expect(agent).toHaveAttribute('aria-expanded', 'false');
			expect(await snapshot(page, 'travel')).toEqual(submitted);
			expect(await snapshot(page, 'alternate')).toEqual(empty);
			expect(await snapshot(page, 'container')).toEqual(empty);
		}
	);
}
