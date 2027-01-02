import { expect, test, type Locator, type Page } from '@playwright/test';
import { createServer } from 'node:http';
import { once } from 'node:events';
import AxeBuilder from '@axe-core/playwright';
import { visit } from './visit.js';

async function setup(page: Page) {
	const response = await visit(page, '/components/file-dropzone');
	expect(await response?.text()).toContain('type="file"');
	const demo = page.locator('.demo');
	const input = demo.getByLabel('Attachments');
	const form = demo.locator('form');
	const valid = () => form.evaluate((node: HTMLFormElement) => node.checkValidity());
	return { demo, input, form, valid };
}
const documentFile = {
	name: 'notes.PDF',
	mimeType: 'application/pdf',
	buffer: Buffer.from('notes')
};

async function drop(input: Locator, names: string[]) {
	await input.evaluate((el, items) => {
		const transfer = new DataTransfer();
		for (const name of items) transfer.items.add(new File([name], name, { type: 'image/png' }));
		el.dispatchEvent(
			new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: transfer })
		);
		el.dispatchEvent(
			new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: transfer })
		);
	}, names);
}

test('keyboard picker, size validation, accessible recovery and canceled reset', async ({
	page,
	browserName
}) => {
	test.setTimeout(60000);
	const { demo, input, form, valid } = await setup(page);
	const submit = demo.getByText('Check files');
	await submit.press('Enter');
	await expect(input).toBeFocused();
	await expect(input).toHaveAccessibleDescription(/Choose a file\./);
	const chooser = page.waitForEvent('filechooser');
	await input.press('Enter');
	await (
		await chooser
	).setFiles([
		documentFile,
		{ name: 'large.png', mimeType: 'image/png', buffer: Buffer.alloc(2 * 1024 * 1024 + 1) }
	]);
	const alert = demo.getByRole('alert');
	await expect(alert).toHaveText('large.png exceeds 2 MiB.');
	await expect(input).toHaveAttribute('aria-invalid', 'true');
	expect(await valid()).toBe(false);
	if (browserName === 'chromium') {
		const { violations } = await new AxeBuilder({ page })
			.include('.demo')
			.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
			.analyze();
		expect(violations.map((rule) => [rule.id, rule.nodes[0].failureSummary])).toEqual([]);
	}
	await demo.getByRole('button', { name: 'Remove large.png' }).press('Enter');
	await expect(input).toBeFocused();
	await expect(alert).toHaveCount(0);
	expect(await valid()).toBe(true);
	await submit.press('Enter');
	await expect(demo.getByRole('status')).toHaveText('1 selected. No files uploaded.');
	await form.evaluate((form: HTMLFormElement) => {
		form.addEventListener('reset', (event) => event.preventDefault(), { once: true });
		form.reset();
	});
	await expect(demo.getByRole('listitem')).toHaveCount(1);
	await demo.getByText('Reset').press('Enter');
	await expect(demo.getByRole('listitem')).toHaveCount(0);
	await expect(alert).toHaveCount(0);
	expect(await input.evaluate((node: HTMLInputElement) => node.files?.length)).toBe(0);
});

test('drops respect type, count, cancellation and inherited disabled state', async ({ page }) => {
	const { demo, input, valid } = await setup(page);
	await drop(input, ['a.pdf', 'b.pdf', 'c.pdf', 'd.pdf']);
	await expect(demo.getByRole('alert')).toHaveText('Choose up to 3 files.');
	await drop(input, ['wrong.jpg', 'notes.png']);
	await expect(demo.getByRole('alert')).toHaveText('wrong.jpg must be a PDF or PNG.');
	expect(await valid()).toBe(false);
	await demo.getByRole('button', { name: 'Remove wrong.jpg' }).click();
	expect(await valid()).toBe(true);
	await input.evaluate((el) =>
		el.addEventListener('drop', (e) => e.preventDefault(), { once: true, capture: true })
	);
	await drop(input, ['canceled.pdf']);
	await expect(demo.getByRole('listitem')).toContainText('notes.png');
	await demo.locator('form').evaluate((form) => {
		const fieldset = document.createElement('fieldset');
		fieldset.disabled = true;
		form.before(fieldset);
		fieldset.append(form);
	});
	await expect(input).toBeDisabled();
	await drop(input, ['disabled.pdf']);
	await expect(demo.getByRole('listitem')).toContainText('notes.png');
});

test('native multipart submission includes only the remaining file bytes in order', async ({
	page
}) => {
	const { demo, input, form } = await setup(page);
	await input.setInputFiles(documentFile);
	await drop(input, ['one.pdf', 'remove.png', 'two.pdf']);
	await demo.getByRole('button', { name: 'Remove remove.png' }).click();
	// A loopback receiver exercises the actual browser encoding without sending files off-device.
	const server = createServer(async (req, res) => {
		try {
			const chunks: Buffer[] = [];
			for await (const chunk of req) chunks.push(chunk);
			const data = await new Response(Buffer.concat(chunks), {
				headers: { 'content-type': req.headers['content-type'] ?? '' }
			}).formData();
			const result = await Promise.all(
				data
					.getAll('attachments')
					.map(async (item) => (typeof item === 'string' ? item : [item.name, await item.text()]))
			);
			res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify(result));
		} catch {
			res.writeHead(400).end('Invalid multipart form');
		}
	});
	server.listen(0, '127.0.0.1');
	try {
		await once(server, 'listening');
		const address = server.address();
		if (!address || typeof address === 'string') throw new Error('Missing local receiver');
		const url = 'http://127.0.0.1:' + address.port + '/upload';
		const response = page.waitForResponse(url);
		await form.evaluate((el: HTMLFormElement, target) => {
			el.action = target;
			el.submit();
		}, url);
		expect(await (await response).json()).toEqual([
			['one.pdf', 'one.pdf'],
			['two.pdf', 'two.pdf']
		]);
	} finally {
		server.close();
	}
});
