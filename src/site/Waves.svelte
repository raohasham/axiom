<script lang="ts">
	// Each strand shares a pair of control curves so the field scales without raster assets.
	const strands = Array.from({ length: 49 }, (_, i) => i / 48);
	function curve(t: number, right: boolean) {
		return right
			? 'M -15 ' +
					(132 + 230 * t) +
					' C 165 ' +
					(408 - 210 * t) +
					' 178 ' +
					(45 + 112 * t) +
					' 312 ' +
					(241 + 64 * t) +
					' S 506 ' +
					(460 - 112 * t) +
					' 682 ' +
					(464 - 84 * t)
			: 'M -15 ' +
					(102 + 253 * t) +
					' C 122 ' +
					(80 + 325 * t) +
					' 160 ' +
					(517 - 370 * t) +
					' 318 ' +
					(302 - 46 * t) +
					' S 470 ' +
					(275 + 230 * t) +
					' 671 ' +
					(437 - 54 * t);
	}
</script>

<svg class="waves" viewBox="0 0 1440 480" preserveAspectRatio="none" fill="none" aria-hidden="true">
	<defs>
		<linearGradient id="strand" x1="0" x2="1" y1="0" y2="0">
			<stop stop-color="currentColor" stop-opacity=".75" />
			<stop offset=".43" stop-color="currentColor" stop-opacity=".54" />
			<stop offset=".76" stop-color="currentColor" stop-opacity=".15" />
			<stop offset="1" stop-color="currentColor" stop-opacity="0" />
		</linearGradient>
	</defs>
	{#each [false, true] as right (right)}
		<g
			transform={right ? 'translate(1440 0) scale(-1 1)' : undefined}
			stroke="url(#strand)"
			stroke-width=".85"
		>
			{#each strands as t (t)}
				<path d={curve(t, right)} />
			{/each}
		</g>
	{/each}
</svg>

<style>
	.waves {
		width: 100%;
		height: 100%;
		position: absolute;
		inset: 0;
		color: #4b77ff;
		z-index: -1;
		pointer-events: none;
		mask-image: linear-gradient(90deg, #000 10%, transparent 34% 66%, #000 90%);
	}
	@media (max-width: 850px) {
		.waves {
			width: 130%;
			left: -15%;
			opacity: 0.75;
		}
	}
	@media (max-width: 580px) {
		.waves {
			width: 150%;
			left: -25%;
			height: 65%;
			top: auto;
			opacity: 0.6;
		}
	}
</style>
