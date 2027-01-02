import type { ComboboxProps, AsyncComboboxProps } from '#lib';

type Input = NonNullable<ComboboxProps['inputProps']>;
type RemoteInput = NonNullable<AsyncComboboxProps['inputProps']>;
const supported: Input = { type: 'search', disabled: true, 'aria-describedby': 'legend' };
// @ts-expect-error The root owns the committed name.
const duplicate: Input = { name: 'draft' };
// @ts-expect-error A file input cannot display the selected label.
const file: RemoteInput = { type: 'file' };
// @ts-expect-error A read-only draft would still allow keyboard selection.
const locked: Input = { readonly: true };
// @ts-expect-error Only committed IDs participate in required validation.
const required: RemoteInput = { required: true };

import type { ComponentProps, Snippet } from 'svelte';
import type {
	AvatarGroup,
	Input as TextInput,
	Progress,
	DataTableProps,
	Button,
	Field
} from '#lib';

type Child<C extends { children?: unknown }> = C['children'];
declare const content: Snippet;
// @ts-expect-error AvatarGroup renders its own people.
const groupChild: Child<ComponentProps<typeof AvatarGroup>> = content;
// @ts-expect-error A native input cannot render children.
const inputChild: Child<ComponentProps<typeof TextInput>> = content;
// @ts-expect-error Use the accessible label.
const progressChild: Child<ComponentProps<typeof Progress>> = content;
// @ts-expect-error A DataTable accepts its named empty snippet.
const tableChild: Child<DataTableProps<string>> = content;
const empty: DataTableProps<string>['empty'] = content;
const buttonChild: ComponentProps<typeof Button>['children'] = content;
const fieldChild: ComponentProps<typeof Field>['children'] = content;
