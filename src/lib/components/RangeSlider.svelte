<script lang="ts">
	import { Slider } from 'bits-ui';
	type Props = Omit<
		Extract<Slider.RootProps, { type: 'multiple' }>,
		'type' | 'children' | 'child' | 'value'
	> & { labels: [string, string]; value: [number, number] };
	let { ref = $bindable(), value = $bindable(), labels, ...rest }: Props = $props();
</script>

<Slider.Root
	{...rest}
	type="multiple"
	bind:ref={() => ref ?? null, (node) => (ref = node)}
	bind:value={() => value, (v) => (value = [v[0], v[1]])}
	data-ax="slider"
>
	<Slider.Range /><Slider.Thumb index={0} aria-label={labels[0]} /><Slider.Thumb
		index={1}
		aria-label={labels[1]}
	/>
</Slider.Root>
