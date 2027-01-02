// package-smoke copies this module into the isolated consumer so that Vite,
// Svelte and the library are resolved from the consumer's installation.
import assert from 'node:assert/strict';
import { build } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { gzipSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

export async function measure() {
	const root = join(import.meta.dirname, 'samples');
	mkdirSync(root);
	const items = 'const items = [{ label: "One", value: "1" }];';
	const samples = {
		'Native button': '<button type="button">Save</button>',
		Button: `<script>import {Button} from '@raohasham/axiom-ui'</script><Button>Save</Button>`,
		'Button subpath': `<script>import Button from '@raohasham/axiom-ui/components/Button.svelte'</script><Button>Save</Button>`,
		NativeSelect: `<script>import {NativeSelect} from '@raohasham/axiom-ui'</script><NativeSelect name="project" aria-label="Project"><option value="1">One</option></NativeSelect>`,
		'Bits UI Select': `<script>import { Select } from '@raohasham/axiom-ui/primitives'; ${items}</script>
			<Select.Root type="single" {items} name="project">
				<Select.Trigger aria-label="Project">Choose</Select.Trigger>
				<Select.Portal><Select.Content><Select.Viewport>
					{#each items as item (item.value)}<Select.Item {...item}>{item.label}</Select.Item>{/each}
				</Select.Viewport></Select.Content></Select.Portal>
			</Select.Root>`,
		Select: `<script>import {Select} from '@raohasham/axiom-ui'; ${items}</script><Select {items} name="project" label="Project"/>`,
		Calendar: `<script>import {Calendar} from '@raohasham/axiom-ui'</script><Calendar calendarLabel="Travel"/>`
	};
	writeFileSync(
		join(root, 'index.html'),
		'<main></main><script type="module" src="/main.js"></script>'
	);
	writeFileSync(
		join(root, 'main.js'),
		"import {mount} from 'svelte';import App from './App.svelte';mount(App,{target:document.querySelector('main')});"
	);
	const rows = [];
	for (const [example, source] of Object.entries(samples)) {
		writeFileSync(join(root, 'App.svelte'), source);
		const result = await build({
			root,
			configFile: false,
			logLevel: 'error',
			plugins: [svelte({ configFile: false })],
			build: { write: false }
		});
		assert.ok('output' in result, 'Expected a single client build');
		const scripts = result.output.filter((file) => file.type === 'chunk');
		const modules = scripts.flatMap((file) =>
			Object.keys(file.modules).map((id) => id.replaceAll('\\', '/'))
		);
		rows.push({
			example,
			'JS bytes': scripts.reduce((n, file) => n + Buffer.byteLength(file.code), 0),
			'gzip bytes': scripts.reduce((n, file) => n + gzipSync(file.code).length, 0),
			'Bits UI': modules.some((id) => id.includes('/bits-ui/')),
			Sonner: modules.some((id) => id.includes('/svelte-sonner/'))
		});
	}
	console.table(rows);
	for (const row of rows) {
		assert.ok(row['JS bytes'] > 0, row.example);
		assert.equal(row.Sonner, false, row.example + ' unexpectedly includes toast code');
		if (['Button', 'Button subpath', 'NativeSelect'].includes(row.example)) {
			assert.equal(row['Bits UI'], false, row.example + ' unexpectedly includes Bits UI');
		}
	}
	assert.ok(
		rows.some((row) => row.example === 'Bits UI Select' && row['Bits UI']),
		'Could not identify Bits UI in the reference build'
	);
}
