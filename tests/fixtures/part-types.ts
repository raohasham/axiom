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
