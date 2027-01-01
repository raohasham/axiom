import type { Select, Combobox } from 'bits-ui';
import type { SvelteHTMLElements } from 'svelte/elements';
import type { Snippet } from 'svelte';

export type Size = 'sm' | 'md' | 'lg';
export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';
export type Variant = 'primary' | 'outline' | 'secondary' | 'ghost' | 'danger';

export type ElementProps<Tag extends keyof SvelteHTMLElements, Props = {}> = Omit<
	SvelteHTMLElements[Tag],
	keyof Props | 'ref'
> &
	Props & {
		ref?: HTMLElementTagNameMap[Tag & keyof HTMLElementTagNameMap] | null;
	};
export type ButtonProps = ElementProps<
	'button',
	{
		variant?: Variant;
		size?: Size;
		loading?: boolean;
		fullWidth?: boolean;
	}
>;
export type Option = {
	value: string;
	label: string;
	disabled?: boolean;
};
export type Sort = { key: string; direction: 'asc' | 'desc' };
export type Column<T> = {
	key: string;
	header: string;
	value: (row: T) => string | number;
	compare?: (a: T, b: T) => number;
	cell?: Snippet<[T]>;
	align?: 'start' | 'end' | 'center';
};

/** Fixed option dimensions in CSS pixels. Set virtual to true for the defaults. */
export type VirtualOptions = {
	rowHeight?: number;
	height?: number;
	overscan?: number;
};

export type SelectParts<T extends Option> = {
	items: readonly T[];
	label: string;
	placeholder?: string;
	triggerProps?: Select.TriggerProps;
	empty?: string;
	contentProps?: Select.ContentProps;
	portalProps?: Select.PortalProps;
	virtual?: boolean | VirtualOptions;
	option?: Snippet<[T, boolean]>;
	ref?: HTMLButtonElement | null;
};

export type SelectProps<T extends Option = Option> = Omit<
	Extract<Select.RootProps, { type: 'single' }>,
	'type' | 'children' | 'items'
> &
	SelectParts<T> & { selected?: Snippet<[T]> };

export type MultiSelectProps<T extends Option = Option> = Omit<
	Extract<Select.RootProps, { type: 'multiple' }>,
	'type' | 'children' | 'items' | 'allowDeselect'
> &
	SelectParts<T> & {
		summary?: (values: readonly string[]) => string;
		removeLabel?: (label: string) => string;
		chip?: Snippet<[T]>;
	};

export type ComboboxProps<T extends Option = Option> = Omit<
	Extract<Combobox.RootProps, { type: 'single' }>,
	'type' | 'children' | 'items' | 'inputValue'
> & {
	items: readonly T[];
	label: string;
	placeholder?: string;
	inputProps?: Omit<Combobox.InputProps, 'child' | 'defaultValue' | 'ref'>;
	contentProps?: Combobox.ContentProps;
	portalProps?: Combobox.PortalProps;
	virtual?: boolean | VirtualOptions;
	option?: Snippet<[T, boolean]>;
	empty?: string;
	filter?: (item: T, query: string) => boolean;
	ref?: HTMLInputElement | null;
};

export type SidebarItem = { href: string; label: string };
