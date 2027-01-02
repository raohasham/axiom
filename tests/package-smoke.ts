import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { strict as assert } from 'node:assert';

const root = process.cwd();
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const minimum = process.argv.includes('--minimum')
	? pkg.peerDependencies.svelte.replace(/^\^/, '')
	: undefined;
const cwd = mkdtempSync(join(tmpdir(), 'axiom-consumer-'));
function run(
	command: string,
	args: string[],
	options: { cwd?: string; stdio?: 'pipe' | 'inherit' } = {}
) {
	return execFileSync(command, args, { cwd, encoding: 'utf8', stdio: 'inherit', ...options });
}
function file(name: string, source: string) {
	writeFileSync(join(cwd, name), source);
}
try {
	const packed = run('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', cwd], {
		cwd: root,
		stdio: 'pipe'
	});
	const archive = JSON.parse(packed)[0].filename;
	const deps = [
		'svelte',
		'@internationalized/date',
		'@sveltejs/vite-plugin-svelte',
		'@sveltejs/ts-content-mapper',
		'@types/node',
		'typescript',
		'vite'
	];
	file(
		'package.json',
		JSON.stringify({
			name: 'axiom-consumer',
			private: true,
			type: 'module',
			dependencies: {
				...Object.fromEntries(deps.map((key) => [key, pkg.devDependencies[key]])),
				...(minimum ? { svelte: minimum } : {}),
				csstype: '3.1.3',
				[pkg.name]: 'file:./' + archive
			}
		})
	);
	run('npm', ['install', '--prefer-offline', '--no-audit', '--no-fund', '--ignore-scripts']);
	file('compiler.ts', readFileSync(join(root, 'tests/compiler.ts'), 'utf8'));
	run('node', ['compiler.ts', ...(minimum ? [minimum] : [])]);
	file(
		'part-types.ts',
		readFileSync(join(root, 'tests/fixtures/part-types.ts'), 'utf8').replaceAll(
			"'#lib'",
			"'@raohasham/axiom-ui'"
		)
	);
	file(
		'tsconfig.json',
		JSON.stringify({
			compilerOptions: {
				moduleResolution: 'bundler',
				module: 'esnext',
				target: 'esnext',
				strict: true,
				skipLibCheck: false,
				noEmit: true,
				types: ['vite/client', 'node']
			},
			contentMappers: [{ package: '@sveltejs/ts-content-mapper' }],
			include: ['part-types.ts', 'Fixture.svelte', 'App.svelte', 'server.ts', 'main.ts']
		})
	);
	file(
		'vite.config.js',
		`import {svelte} from '@sveltejs/vite-plugin-svelte';export default {plugins:[svelte()]};`
	);
	file(
		'App.svelte',
		`<script lang="ts">
 import {Field,Input,DataTable,Select,Sidebar,Combobox,AsyncCombobox,MultiSelect,type OptionLoader,type VirtualOptions,type Column} from '@raohasham/axiom-ui';
 import {Tabs} from '@raohasham/axiom-ui/primitives';
 import Button from '@raohasham/axiom-ui/components/Button.svelte';
 const virtual:VirtualOptions={rowHeight:48,height:200};
 const choices=[{value:'yes',label:'Yes',id:1}] as const;
 const load:OptionLoader<typeof choices[number]>=async (query, signal)=>{
  if(import.meta.env.SSR) throw new Error('Unexpected server request');
  signal.throwIfAborted();
  return choices.filter(choice=>choice.label.includes(query));
 };
 let value=$state('Alex');
 const rows=[{id:'first',name:'Rao'}];
 const columns:Column<typeof rows[number]>[]=[{key:'name',header:'Name',value:r=>r.name}];
 </script>
 <Button variant="primary" onclick={()=>value='Saved'}>{value}</Button>
 <Field label="Name">{#snippet children(props)}<Input {...props} bind:value name="name"/>{/snippet}</Field>
 <DataTable {rows} {columns} rowKey={item=>item.id} caption="People"/>
 <Sidebar items={[{href:'/',label:'Home'}]} label="Workspace"/>
 <MultiSelect required items={choices} virtual label="Choices">{#snippet chip(item)}{item.id.toFixed(0)}{/snippet}</MultiSelect>
 <Combobox required items={choices} {virtual} label="Search"/>
 <AsyncCombobox required {load} selectedItem={choices[0]} value="yes" {virtual} label="Directory" name="id">
  {#snippet option(item)}{item.id.toFixed(0)}{/snippet}
 </AsyncCombobox>
 <Select required label="Choice" items={choices} virtual>{#snippet option(item)}{item.id.toFixed(0)}{/snippet}</Select>
 <Tabs.Root value="one"><Tabs.List aria-label="Views"><Tabs.Trigger value="one">One</Tabs.Trigger></Tabs.List><Tabs.Content value="one">Details</Tabs.Content></Tabs.Root>`
	);
	file(
		'Fixture.svelte',
		readFileSync('tests/fixtures/Consumer.svelte', 'utf8').replaceAll(
			"'#lib'",
			"'@raohasham/axiom-ui'"
		)
	);
	file(
		'index.html',
		'<html data-axiom><body><main></main><script type="module" src="/main.ts"></script></body></html>'
	);
	file(
		'main.ts',
		`import {hydrate,mount} from 'svelte';
		import '@raohasham/axiom-ui/styles.css';
		import Fixture from './Fixture.svelte';
		import App from './App.svelte';
		const target=document.querySelector('main')!;
		if(location.search==='?app') mount(App,{target});
		else if(target.hasChildNodes()) hydrate(Fixture,{target,recover:false});
		else mount(Fixture,{target});`
	);
	file(
		'server.ts',
		`import {render} from 'svelte/server';import App from './App.svelte';import Fixture from './Fixture.svelte';export const html=render(App).body;export const fixture=render(Fixture).body;`
	);
	run('npm', ['exec', '--', 'tsc', '--noEmit', '--runExternalCode']);
	run('npm', ['exec', '--', 'vite', 'build']);
	run('npm', ['exec', '--', 'vite', 'build', '--ssr', 'server.ts', '--outDir', 'server']);
	const { html, fixture } = await import(pathToFileURL(join(cwd, 'server/server.js')).href);
	const controls = html.match(/<(?:button|input)\b[^>]*role="combobox"[^>]*>/g) ?? [];
	assert.equal(controls.length, 4);
	for (const control of controls) assert.match(control, /aria-required="true"/);
	for (const content of [
		'Alex',
		'Rao',
		'Details',
		'name="name"',
		'aria-label="Workspace"',
		'aria-label="Choices"',
		'aria-label="Directory"',
		'value="Yes"',
		'name="id"',
		'aria-label="Search"'
	])
		assert.ok(html.includes(content), content);
	assert.doesNotMatch(fixture, /private-team|jo@example\.invalid/);
	assert.match(fixture, /data-explicit="kept"/);
	if (process.argv.includes('--sizes')) {
		file('bundle-sizes.mjs', readFileSync(join(root, 'tests/bundle-sizes.mjs'), 'utf8'));
		const { measure } = await import(pathToFileURL(join(cwd, 'bundle-sizes.mjs')).href);
		await measure();
	}
	if (process.argv.includes('--browser')) {
		const template = readFileSync(join(cwd, 'dist/index.html'), 'utf8');
		file(
			'dist/ssr.html',
			template.replace('<main></main>', () => '<main>' + fixture + '</main>')
		);
		execFileSync(
			'npm',
			['exec', '--', 'playwright', 'test', '--config', 'playwright.consumer.config.ts'],
			{
				cwd: root,
				stdio: 'inherit',
				env: { ...process.env, AXIOM_CONSUMER: cwd }
			}
		);
	}
	console.log('Consumer type checking, client build and server rendering passed.');
} finally {
	rmSync(cwd, { recursive: true, force: true });
}
