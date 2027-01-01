<script lang="ts">
	import { Dialog } from 'bits-ui';
	import type { Snippet } from 'svelte';
	type Props = Omit<Dialog.RootProps, 'children'> & {
		title: string;
		description?: string;
		side?: 'start' | 'end' | 'bottom' | 'top';
		trigger?: Snippet;
		children: Snippet<[() => void]>;
		closeLabel?: string;
		size?: string;
		triggerProps?: Dialog.TriggerProps;
		contentProps?: Dialog.ContentProps;
		portalProps?: Dialog.PortalProps;
	};
	let {
		open = $bindable(false),
		title,
		description,
		side = 'end',
		trigger,
		children,
		closeLabel = 'Close',
		size,
		triggerProps,
		contentProps,
		portalProps,
		onOpenChange,
		...rest
	}: Props = $props();
	function close() {
		open = false;
		onOpenChange?.(false);
	}
</script>

<Dialog.Root {...rest} bind:open {onOpenChange}>
	{#if trigger}<Dialog.Trigger {...triggerProps} data-ax="button" data-variant="outline">
			{@render trigger()}
		</Dialog.Trigger>{/if}
	<Dialog.Portal {...portalProps}>
		<Dialog.Overlay />
		<Dialog.Content {...contentProps} data-ax="drawer" data-side={side} --ax-drawer-size={size}>
			<div data-part="header">
				<Dialog.Title>{title}</Dialog.Title><Dialog.Close aria-label={closeLabel}>×</Dialog.Close>
			</div>
			{#if description}<Dialog.Description>{description}</Dialog.Description>{/if}
			{@render children(close)}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
