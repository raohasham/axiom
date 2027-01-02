import { parse as parseModule } from '@babel/parser';
import { parse as parseComponent } from 'svelte/compiler';
import { globSync, readFileSync } from 'node:fs';

function isNode(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function assertion(node: unknown) {
	return isNode(node) && (node.type === 'TSAsExpression' || node.type === 'TSTypeAssertion');
}

// Svelte parses script, module and markup expressions together. Use Babel's
// TypeScript grammar for standalone modules (including embedded Svelte strings).
export function lintSource(filename: string, source: string) {
	const tree = filename.endsWith('.svelte')
		? parseComponent(source, { modern: true, filename })
		: parseModule(source, { sourceType: 'module', plugins: ['typescript'] });
	const messages = new Set<string>();
	const visited = new WeakSet<object>();
	function visit(node: unknown) {
		if (!isNode(node) || visited.has(node)) return;
		visited.add(node);
		const fail = (reason: string) => {
			const line = source
				.slice(0, typeof node.start === 'number' ? node.start : 0)
				.split('\n').length;
			messages.add(filename + ':' + line + ' ' + reason);
		};
		if (node.type === 'TSAnyKeyword')
			fail('Avoid explicit any. Narrow an unknown input or supply its actual type.');
		if (
			assertion(node) &&
			isNode(node.expression) &&
			assertion(node.expression) &&
			isNode(node.expression.typeAnnotation) &&
			node.expression.typeAnnotation.type === 'TSUnknownKeyword'
		)
			fail('Do not cast through unknown. Check the value before narrowing.');
		if (
			['Line', 'Block', 'CommentLine', 'CommentBlock'].includes(String(node.type)) &&
			typeof node.value === 'string'
		) {
			const directive = node.value.match(/@ts-(ignore|nocheck|expect-error)\b/);
			if (directive) {
				const negativeTest =
					directive[1] === 'expect-error' &&
					filename.startsWith('tests/') &&
					/@ts-expect-error\s+\S+/.test(node.value);
				if (!negativeTest)
					fail(
						'Remove ' + directive[0] + '. Only explained negative tests may use @ts-expect-error.'
					);
			}
		}
		for (const child of Object.values(node)) visit(child);
	}
	visit(tree);
	return [...messages];
}

if (import.meta.main) {
	const files = globSync(['*.ts', '{src,scripts,tests}/**/*.{ts,svelte}']).filter(
		(path) => !path.endsWith('.d.ts')
	);
	let failed = false;
	for (const file of files) {
		const issues = lintSource(file.replaceAll('\\', '/'), readFileSync(file, 'utf8'));
		if (!issues.length) continue;
		failed = true;
		for (const message of issues) console.error(message);
	}
	if (failed) process.exitCode = 1;
	else console.log('Checked TypeScript safety in ' + files.length + ' source files.');
}
