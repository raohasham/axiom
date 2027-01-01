<script lang="ts" generics="T extends SidebarItem">
	import type { Snippet } from 'svelte';
	import type { ElementProps, SidebarItem } from '../types.js';
	let {
		ref = $bindable(null),
		label,
		items,
		current,
		collapsed = $bindable(false),
		collapsible = true,
		onCollapsedChange,
		icon,
		trailing,
		header,
		footer,
		collapseLabel = 'Collapse navigation',
		expandLabel = 'Expand navigation',
		onNavigate,
		...rest
	}: ElementProps<
		'nav',
		{
			label: string;
			items: readonly T[];
			current?: string;
			collapsible?: boolean;
			collapsed?: boolean;
			collapseLabel?: string;
			expandLabel?: string;
			onCollapsedChange?: (collapsed: boolean) => void;
			onNavigate?: (item: T, event: MouseEvent) => void;
			icon?: Snippet<[T]>;
			trailing?: Snippet<[T]>;
			header?: Snippet<[boolean]>;
			footer?: Snippet<[boolean]>;
			children?: never;
		}
	> = $props();
</script>

<nav
	{...rest}
	bind:this={ref}
	aria-label={label}
	data-ax="sidebar"
	data-collapsed={collapsed ? '' : undefined}
>
	{#if header || collapsible}
		<div data-part="header">
			{@render header?.(collapsed)}
			{#if collapsible}
				<button
					type="button"
					aria-label={collapsed ? expandLabel : collapseLabel}
					onclick={() => {
						collapsed = !collapsed;
						onCollapsedChange?.(collapsed);
					}}
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.8"
						aria-hidden="true"
					>
						<rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" />
					</svg>
				</button>
			{/if}
		</div>
	{/if}
	<ul>
		{#each items as item (item.href)}
			<li>
				<a
					href={item.href}
					aria-current={item.href === current ? 'page' : undefined}
					title={collapsed ? item.label : undefined}
					aria-label={collapsed ? item.label : undefined}
					onclick={(event) => onNavigate?.(item, event)}
				>
					{#if icon}<span aria-hidden="true" data-part="icon">{@render icon(item)}</span>
					{:else if collapsed}<span aria-hidden="true">{Array.from(item.label)[0]}</span>{/if}
					{#if !collapsed}{item.label}{#if trailing}<span data-part="trailing">
								{@render trailing(item)}
							</span>{/if}{/if}
				</a>
			</li>
		{/each}
	</ul>
	{#if footer}<div data-part="footer">{@render footer(collapsed)}</div>{/if}
</nav>
