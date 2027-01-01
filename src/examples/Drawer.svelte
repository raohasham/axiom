<script lang="ts">
	import { Drawer, Button, Switch } from '#lib';
</script>

<Drawer size="24rem" title="Notifications" description="Choose how we contact you.">
	{#snippet trigger()}Preferences{/snippet}{#snippet children(close)}<label>
			<Switch checked /> Product updates
		</label><Button onclick={close}>Done</Button>{/snippet}
</Drawer>
