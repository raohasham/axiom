import { test, expect } from '@playwright/test';
import { visit } from './visit.js';
import AxeBuilder from '@axe-core/playwright';
import { readdirSync } from 'node:fs';

const paths = readdirSync('build', { recursive: true, encoding: 'utf8' })
	.filter((file) => file.endsWith('.html'))
	.map(
		(file) =>
			'/' +
			file
				.replaceAll('\\', '/')
				.replace(/\.html$/, '')
				.replace(/^index$/, '')
	);

test.describe.configure({ mode: 'parallel' });
for (const theme of ['light', 'dark']) {
	test(theme + ' theme across every prerendered route', async ({ page }, info) => {
		expect(paths).toContain('/components');
		await page.addInitScript((theme) => localStorage.setItem('ax-theme', theme), theme);
		const review: { path: string; incomplete: { id: string; targets: unknown[] }[] }[] = [];
		const titles = new Set<string>();
		for (const path of paths) {
			await test.step(path, async () => {
				await page.setViewportSize({ width: 1320, height: 900 });
				const response = await visit(page, path);
				expect(response?.ok(), path).toBe(true);
				await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
				await page.evaluate(() => document.fonts.ready);
				const title = await page.title();
				expect.soft(titles.has(title), title).toBe(false);
				titles.add(title);
				// The static site has no cross-origin frames. Keep analysis in this page.
				const { violations, incomplete } = await new AxeBuilder({ page })
					.setLegacyMode()
					.options({
						runOnly: {
							type: 'tag',
							values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
						},
						resultTypes: ['violations', 'incomplete']
					})
					.analyze();
				review.push({
					path,
					incomplete: incomplete.map((rule) => ({
						id: rule.id,
						targets: rule.nodes.map((n) => n.target)
					}))
				});
				expect
					.soft(
						violations.map((rule) => [
							rule.id,
							rule.nodes.map((n) => [n.target, n.failureSummary])
						]),
						path
					)
					.toEqual([]);
				await page.setViewportSize({ width: 320, height: 720 });
				const size = await page.evaluate(() => {
					const demo = document.querySelector('.demo');
					return {
						page: document.documentElement.scrollWidth,
						demo: demo ? demo.scrollWidth - demo.clientWidth : 0
					};
				});
				expect.soft(size.page, path).toBeLessThanOrEqual(320);
				expect.soft(size.demo, path).toBeLessThanOrEqual(1);
			});
		}
		await info.attach('Manual checks for ' + theme, {
			body: JSON.stringify(review, null, 2),
			contentType: 'application/json'
		});
	});
}
