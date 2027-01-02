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
// Wrappers that own their contents must not silently accept snippets.
export type LeafProps<Tag extends keyof SvelteHTMLElements, Props = {}> = ElementProps<
	Tag,
	Props & { children?: never }
>;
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
export type CheckboxGroupProps<T extends Option = Option> = ElementProps<
	'fieldset',
	{
		legend: string;
		items: readonly T[];
		value?: string[];
		onValueChange?: (next: string[]) => void;
		hint?: string;
		error?: string;
		/** Require one or more enabled choices. */
		required?: boolean;
		requiredLabel?: string;
		requiredMessage?: string;
		orientation?: 'vertical' | 'horizontal';
		option?: Snippet<[T, boolean]>;
		children?: never;
	}
>;
export type Sort = { key: string; direction: 'asc' | 'desc' };
export type Column<T> = {
	key: string;
	header: string;
	value: (row: T) => string | number;
	compare?: (a: T, b: T) => number;
	cell?: Snippet<[T]>;
	align?: 'start' | 'end' | 'center';
};

export type TableSelection<T> = {
	/** Accessible name for each row checkbox, including the row's identity. */
	rowLabel: (row: T) => string;
	isDisabled?: (row: T) => boolean;
	pageLabel?: string;
	summary?: (count: number) => string;
};

export type TablePagination = {
	pageSize: number;
	/** Supply a server total when rows already contain just the requested page. */
	totalRows?: number;
	label?: string;
	previousLabel?: string;
	nextLabel?: string;
	summary?: (page: number, pages: number) => string;
};

export type DataTableProps<T, K extends string | number = string | number> = LeafProps<
	'table',
	{
		caption: string;
		columns: readonly Column<T>[];
		rows: readonly T[];
		rowKey: (row: T) => K;
		sort?: Sort;
		manualSort?: boolean;
		onSortChange?: (next?: Sort) => void;
		selection?: TableSelection<T>;
		selectedKeys?: K[];
		onSelectionChange?: (keys: K[]) => void;
		pagination?: TablePagination;
		/** One-based page number. */
		page?: number;
		onPageChange?: (page: number) => void;
		empty?: Snippet;
	}
>;

/** Fixed option dimensions in CSS pixels. Set virtual to true for the defaults. */
export type VirtualOptions = {
	rowHeight?: number;
	height?: number;
	overscan?: number;
};

export type SelectParts<T extends Option> = {
	items: readonly T[];
	label: string;
	/** Form ID for the visible control and its submitted value. Overrides the part's form. */
	form?: string;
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
	SelectParts<T> & { selected?: Snippet<[T]>; selectedItem?: T; unavailable?: string };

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
	/** Form ID for the visible control and its submitted value. Overrides the part's form. */
	form?: string;
	placeholder?: string;
	inputProps?: Omit<
		Combobox.InputProps,
		'child' | 'defaultValue' | 'ref' | 'type' | 'name' | 'readonly' | 'required' | 'value'
	> & {
		type?: 'text' | 'search';
	};
	contentProps?: Combobox.ContentProps;
	portalProps?: Combobox.PortalProps;
	virtual?: boolean | VirtualOptions;
	option?: Snippet<[T, boolean]>;
	empty?: string;
	/** Use false for externally ranked results. */
	filter?: false | ((item: T, query: string) => boolean);
	/** Resolve committed records independently of the current search results. */
	resolveSelection?: (value: string) => T | undefined;
	/** A row was confirmed without changing its ID. */
	onReselect?: (item: T) => void;
	/** Display an existing selection missing from the current result page. */
	selectedItem?: T;
	unavailable?: string;
	onQueryChange?: (query: string) => void;
	resultsLabel?: (count: number) => string;
	ref?: HTMLInputElement | null;
};

export type OptionLoader<T extends Option = Option> = (
	query: string,
	signal: AbortSignal
) => Promise<readonly T[]>;

export type AsyncComboboxProps<T extends Option = Option> = Omit<
	ComboboxProps<T>,
	'items' | 'filter' | 'resolveSelection' | 'onReselect'
> & {
	load: OptionLoader<T>;
	/** Delay before starting the request in milliseconds. Defaults to 250. */
	debounce?: number;
	/** Minimum length of the trimmed query. Zero enables loading on open. */
	minChars?: number;
	prompt?: string;
	loading?: string;
	loadError?: string;
	onLoadError?: (error: unknown, query: string) => void;
	onItemChange?: (item: T | undefined) => void;
};

export type SidebarItem = { href: string; label: string };

export type FileProblem =
	| { reason: 'count'; limit: number }
	| { reason: 'type'; file: File; accept: string }
	| { reason: 'size'; file: File; limit: number };

export type FileDropzoneProps = ElementProps<
	'input',
	{
		type?: never;
		value?: never;
		children?: never;
		label: string;
		hint?: string;
		files?: FileList;
		maxFiles?: number;
		/** Maximum bytes per file, inclusive. */
		maxBytes?: number;
		error?: string;
		requiredMessage?: string;
		formatProblem?: (problem: FileProblem) => string;
		removeLabel?: (file: File, index: number) => string;
		prompt?: Snippet<[dragging: boolean]>;
		file?: Snippet<[file: File, index: number]>;
	}
>;
