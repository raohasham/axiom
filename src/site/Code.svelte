<script lang="ts">
	import Copy from '@lucide/svelte/icons/copy';
	import Check from '@lucide/svelte/icons/check';
	import { onDestroy } from 'svelte';
	let {
		source,
		highlighted,
		language = 'Svelte'
	}: { source: string; highlighted?: string; language?: string } = $props();
	let status = $state('Copy'),
		timer: ReturnType<typeof setTimeout> | undefined;
	async function copy() {
		clearTimeout(timer);
		try {
			await navigator.clipboard.writeText(source);
			status = 'Copied';
		} catch {
			status = 'Select code to copy';
		}
		timer = setTimeout(() => (status = 'Copy'), 2200);
	}
	onDestroy(() => clearTimeout(timer));
</script>

<div class="codewrap">
	<div>
		{language}<button type="button" onclick={copy} aria-live="polite">
			{#if status === 'Copied'}<Check size={15} />{:else}<Copy size={15} />{/if}{status}
		</button>
	</div>
	{#if highlighted}
		<!-- Only trusted, build-time Shiki output from the local examples is accepted here. -->
		{@html highlighted}
	{:else}<pre><code>{source}</code></pre>{/if}
</div>
