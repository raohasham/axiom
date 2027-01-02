// Copied to the isolated consumer so both compiler and sources come from its installation.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { compile, VERSION } from 'svelte/compiler';
import assert from 'node:assert/strict';

const root = 'node_modules/@raohasham/axiom-ui/dist/src';
const files = readdirSync(root, { recursive: true, encoding: 'utf8' }).filter((path) =>
	path.endsWith('.svelte')
);
assert.ok(files.length);
if (process.argv[2]) assert.equal(VERSION, process.argv[2]);
const diagnostics = [];
for (const file of files) {
	const filename = join(root, file);
	const source = readFileSync(filename, 'utf8');
	for (const generate of ['client', 'server'] as const) {
		const { warnings } = compile(source, { filename, generate });
		for (const warning of warnings)
			diagnostics.push([file, generate, warning.code, warning.start?.line, warning.message]);
	}
}
assert.deepEqual(diagnostics, []);
console.log(
	`Svelte ${VERSION} compiled ${files.length} packed components for client and server without warnings.`
);
