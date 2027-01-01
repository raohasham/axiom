<script lang="ts">
	import { Label, Input, Stack } from '#lib';
	const id = $props.id();
</script>

<Stack gap=".35rem">
	<Label.Root for={id}>Team name</Label.Root><Input {id} placeholder="Engineering" />
</Stack>
