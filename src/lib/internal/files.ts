import type { FileProblem } from '../types.js';

// Picker hints can be bypassed and don't apply to drops. Treat MIME and
// extension entries as alternatives. No file contents are read here.
export function fileProblem(
	files: readonly File[],
	accept?: string | null,
	maxFiles?: number,
	maxBytes?: number
): FileProblem | undefined {
	if (maxFiles !== undefined && files.length > maxFiles)
		return { reason: 'count', limit: maxFiles };
	const rules = accept
		?.toLowerCase()
		.split(',')
		.map((entry) => entry.trim())
		.filter(Boolean);
	for (const file of files) {
		if (maxBytes !== undefined && file.size > maxBytes)
			return { reason: 'size', file, limit: maxBytes };
		if (accept && rules?.length) {
			const type = file.type.toLowerCase();
			const name = file.name.toLowerCase();
			if (
				!rules.some((rule) =>
					rule.startsWith('.')
						? name.endsWith(rule)
						: rule.endsWith('/*')
							? type.startsWith(rule.slice(0, -1))
							: type === rule
				)
			) {
				return { reason: 'type', file, accept };
			}
		}
	}
}

export function describeProblem(problem: FileProblem) {
	switch (problem.reason) {
		case 'count':
			return problem.limit === 1
				? 'Choose only one file.'
				: 'Choose up to ' + problem.limit + ' files.';
		case 'size':
			return problem.file.name + ' exceeds the ' + problem.limit + ' byte limit.';
		case 'type':
			return problem.file.name + ' is not an accepted file type.';
	}
}
