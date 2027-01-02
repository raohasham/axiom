<script lang="ts">
	import { fileProblem, describeProblem } from '../internal/files.js';
	import { onFormReset } from '../internal/form-reset.js';
	import type { FileDropzoneProps } from '../types.js';

	const uid = $props.id();
	let {
		ref = $bindable(null),
		files = $bindable(),
		id = uid,
		label,
		hint,
		error,
		maxFiles,
		maxBytes,
		prompt,
		file,
		formatProblem = describeProblem,
		removeLabel = (item) => 'Remove ' + item.name,
		requiredMessage = 'Choose a file.',
		ondragover,
		ondragleave,
		ondrop,
		oninput,
		onchange,
		oninvalid,
		...rest
	}: FileDropzoneProps = $props();

	let dragging = $state(false);
	let attempted = $state(false);
	let rejected = $state(false);
	let entries = $derived(Array.from(files ?? []));
	// Use an occurrence key for repeated references in one FileList. The
	// original File stays the key for ordinary rows across additions/removals.
	let rows = $derived.by(() => {
		const seen = new Set<File>();
		return entries.map((item) => {
			const key = seen.has(item) ? {} : item;
			seen.add(item);
			return { item, key };
		});
	});
	let limit = $derived(rest.multiple ? maxFiles : 1);
	function validationMessage(current: readonly File[]) {
		if (error) return error;
		const problem = fileProblem(current, rest.accept, limit, maxBytes);
		if (problem) return formatProblem(problem);
		return attempted && rest.required && !current.length ? requiredMessage : '';
	}
	let message = $derived(validationMessage(entries));

	// Native handlers can call requestSubmit before Svelte flushes bindings
	// or attachments. Validate the files belonging to this event immediately.
	function validateEvent(node: HTMLInputElement) {
		node.setCustomValidity(validationMessage(Array.from(node.files ?? [])));
	}
	let description = $derived(
		[rest['aria-describedby'], uid + '-prompt', hint && uid + '-hint', message && uid + '-error']
			.filter(Boolean)
			.join(' ')
	);

	function observeReset(node: HTMLInputElement) {
		return onFormReset(node, () => {
			// Older Svelte versions can empty the same FileList in place.
			const empty = new DataTransfer().files;
			node.files = empty;
			files = empty;
			attempted = false;
			rejected = false;
			dragging = false;
			validateEvent(node);
		});
	}

	function validate(node: HTMLInputElement) {
		node.setCustomValidity(message || '');
		return () => node.setCustomValidity('');
	}

	// Use the native input for both submission and the binding. Copy files
	// during the drop event, before the browser protects its drag data store.
	function replace(next: readonly File[]) {
		if (!ref || ref.matches(':disabled')) return;
		const transfer = new DataTransfer();
		for (const item of next) transfer.items.add(item);
		const input = ref;
		input.files = transfer.files;
		input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
		input.dispatchEvent(new Event('change', { bubbles: true }));
	}

	function remove(index: number) {
		if (!ref || ref.matches(':disabled')) return;
		ref.focus({ preventScroll: true });
		replace(entries.filter((_, i) => i !== index));
	}
</script>

<div
	data-ax="file-dropzone"
	data-dragging={dragging || undefined}
	data-invalid={!!message || undefined}
>
	<label for={id}>{label}</label>
	<div data-part="picker">
		<div id={uid + '-prompt'}>
			{#if prompt}{@render prompt(dragging)}{:else}{dragging
					? 'Drop files here'
					: 'Choose files or drop them here'}{/if}
		</div>
		<input
			{...rest}
			{id}
			type="file"
			bind:this={ref}
			bind:files
			aria-describedby={description}
			aria-invalid={!!message || rest['aria-invalid']}
			{@attach observeReset}
			{@attach validate}
			oninvalid={(event) => {
				oninvalid?.(event);
				if (!event.defaultPrevented) attempted = true;
			}}
			oninput={(event) => {
				validateEvent(event.currentTarget);
				oninput?.(event);
			}}
			onchange={(event) => {
				validateEvent(event.currentTarget);
				rejected = false;
				onchange?.(event);
			}}
			ondragover={(event) => {
				ondragover?.(event);
				if (event.defaultPrevented || !event.dataTransfer?.types.includes('Files')) return;
				event.preventDefault();
				dragging = !event.currentTarget.matches(':disabled');
				event.dataTransfer.dropEffect = dragging ? 'copy' : 'none';
			}}
			ondragleave={(event) => {
				dragging = false;
				ondragleave?.(event);
			}}
			ondrop={(event) => {
				dragging = false;
				ondrop?.(event);
				if (event.defaultPrevented) return;
				event.preventDefault();
				if (event.currentTarget.matches(':disabled') || !event.dataTransfer?.files.length) return;
				const next = Array.from(event.dataTransfer.files);
				if (!rest.multiple && next.length > 1) {
					rejected = true;
					return;
				}
				replace(next);
			}}
		/>
	</div>
	{#if hint}<small id={uid + '-hint'}>{hint}</small>{/if}
	{#if rejected}<small role="alert">{formatProblem({ reason: 'count', limit: 1 })}</small>{/if}
	{#if message}<small id={uid + '-error'} role="alert">{message}</small>{/if}
	{#if entries.length}
		<ul>
			{#each rows as { item, key }, index (key)}
				<li>
					<span>
						{#if file}{@render file(item, index)}{:else}{item.name}{/if}
					</span>
					<button
						type="button"
						form={rest.form}
						disabled={rest.disabled}
						aria-label={removeLabel(item, index)}
						onclick={() => remove(index)}
					>
						×
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>
