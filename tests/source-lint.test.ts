import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compile } from 'svelte/compiler';
import { compilerOptions } from '../scripts/compiler-options.ts';
import { lintSource } from '../scripts/source-lint.ts';

for (const ext of ['ts', 'svelte']) {
	test('type safety checks in .' + ext, () => {
		const lint = (body: string) =>
			lintSource(
				'src/probe.' + ext,
				ext === 'svelte' ? '<script lang="ts">' + body + '</script>' : body
			);
		for (const [probe, diagnostic] of [
			['let value: any = 0;', 'explicit any'],
			['// @ts-ignore\nconst n: number = "bad";', '@ts-ignore'],
			['/* @ts-nocheck */\nconst n: number = "bad";', '@ts-nocheck'],
			['const n = source as unknown as number;', 'cast through unknown']
		] as const) {
			const findings = lint(probe);
			assert.equal(findings.length, 1, probe);
			assert.ok(findings[0].includes(diagnostic));
		}
		assert.deepEqual(lint("const text = 'any @ts-ignore' as const;"), []);
	});
}
test('type checks cover markup and keep exceptions local to negative tests', () => {
	assert.equal(
		lintSource('src/test.svelte', '<script lang="ts">const id = 123;</script>{id as any}').length,
		1
	);
	const sample = '// @ts-expect-error Invalid option\nconst value: false=true;';
	assert.deepEqual(lintSource('tests/probe.ts', sample), []);
	assert.equal(lintSource('src/probe.ts', sample).length, 1);
});
test('first-party components compile in runes mode, dependencies opt in independently', () => {
	for (const filename of [
		'src/examples/Accordion.svelte',
		'src/site/Waves.svelte',
		'src/routes/guides/+page.svelte',
		'tests/fixtures/Consumer.svelte'
	]) {
		const source = readFileSync(filename, 'utf8');
		for (const generate of ['client', 'server'] as const) {
			const result = compile(source, { ...compilerOptions, filename, generate });
			assert.equal(result.metadata.runes, true);
			assert.deepEqual(result.warnings, []);
		}
	}
	for (const filename of [
		'node_modules/kit/src/Legacy.svelte',
		'C:\\app\\node_modules\\pkg\\src\\Widget.svelte'
	])
		assert.equal(compilerOptions.runes({ filename }), undefined);
});
