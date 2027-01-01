<script lang="ts">
	import { NativeSelect } from '#lib';
	let value = $state('en');
</script>

<NativeSelect aria-label="Language" name="language" bind:value>
	<option value="en">English</option><option value="de">Deutsch</option><option value="fr">
		Français
	</option>
</NativeSelect>
