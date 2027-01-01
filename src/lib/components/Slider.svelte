<script lang="ts">
	import { Slider } from 'bits-ui';
	type Props = Omit<
		Extract<Slider.RootProps, { type: 'single' }>,
		'type' | 'children' | 'child'
	> & { label: string; thumbProps?: Slider.ThumbProps };
	let { ref = $bindable(null), value = $bindable(), label, thumbProps, ...rest }: Props = $props();
</script>

<Slider.Root {...rest} type="single" bind:ref bind:value data-ax="slider">
	<Slider.Range /><Slider.Thumb {...thumbProps} index={0} aria-label={label} />
</Slider.Root>
