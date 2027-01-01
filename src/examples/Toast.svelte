<script lang="ts">
	import { Button, toast, Toaster } from '#lib';
</script>

<Toaster position="bottom-right" /><Button
	onclick={() => toast.success('Changes saved', { description: 'Your document is up to date.' })}
>
	Show toast
</Button>
