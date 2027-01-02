import type { CompileOptions } from 'svelte/compiler';

// Only opt our own components into runes. Dependencies select their own mode.
export const compilerOptions = {
	runes({ filename }) {
		const path = filename.replaceAll('\\', '/');
		if (/(^|\/)node_modules\//.test(path)) return undefined;
		return /(^|\/)(src|tests\/fixtures)\//.test(path) ? true : undefined;
	}
} satisfies CompileOptions;
