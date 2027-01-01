import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// WCAG relative luminance for the default sRGB tokens.
function luminance(hex: string) {
	assert.match(hex, /^#[0-9a-f]{3}([0-9a-f]{3})?$/i);
	const channels =
		hex.length === 4
			? hex
					.slice(1)
					.split('')
					.map((c) => c + c)
			: hex.slice(1).match(/../g)!;
	return channels.reduce((sum, channel, i) => {
		const value = parseInt(channel, 16) / 255;
		const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
		return sum + linear * [0.2126, 0.7152, 0.0722][i];
	}, 0);
}
const css = readFileSync('src/lib/tokens.css', 'utf8');
const [light, dark] = css.split("[data-axiom][data-theme='dark']");
for (const [theme, source] of [
	['light', light],
	['dark', light + dark]
]) {
	test(
		theme + ' form controls, focus rings and text meet minimum contrast on their surfaces',
		() => {
			const colors = new Map(
				Array.from(source.matchAll(/--ax-([\w-]+):\s*(#[0-9a-f]+);/gi), ([, token, color]) => [
					token,
					luminance(color)
				])
			);
			function check(a: string, b: string, minimum: number) {
				const x = colors.get(a)!,
					y = colors.get(b)!;
				const ratio = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
				assert.ok(ratio >= minimum, a + ' on ' + b + ' has contrast ' + ratio.toFixed(2));
			}
			for (const background of ['surface', 'soft']) {
				for (const control of ['focus', 'control-border', 'track', 'accent'])
					check(control, background, 3);
				for (const text of ['text', 'muted', 'info', 'danger']) check(text, background, 4.5);
			}
			check('on-accent', 'accent', 4.5);
			check('on-accent', 'track', 3);
		}
	);
}
