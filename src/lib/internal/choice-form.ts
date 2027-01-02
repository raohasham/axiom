import { untrack } from 'svelte';
import { onFormReset } from './form-reset.js';

export function activeDescendant(value: unknown) {
	return typeof value === 'string' ? value : undefined;
}

type Control = HTMLInputElement | HTMLButtonElement;

// A portal does not inherit disabled state from the fieldset around its trigger.
// Check at dispatch too, since an interaction can precede mutation delivery.
export function blocked(node: Control | null | undefined, disabled?: boolean) {
	return disabled || node?.matches(':disabled');
}

/** Observe only the open control and its owning fieldsets, including nested groups. */
export function watchChoiceForm(node: Control, dismiss: () => void) {
	function check() {
		// Native matching also honors the first legend exception.
		if (node.matches(':disabled')) dismiss();
	}
	const observer = new MutationObserver(check);
	const options = { attributeFilter: ['disabled'] };
	observer.observe(node, options);
	for (
		let field = node.closest('fieldset');
		field;
		field = field.parentElement?.closest('fieldset') ?? null
	) {
		observer.observe(field, options);
	}
	const remove = onFormReset(node, dismiss);
	untrack(check);
	return () => {
		observer.disconnect();
		remove();
	};
}
