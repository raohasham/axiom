<script lang="ts">
	import { Skeleton, Stack } from '#lib';
</script>

<Stack direction="row" align="center" role="group" aria-busy="true" aria-label="Loading profile">
	<Skeleton circle width="3rem" height="3rem" /><Stack gap=".45rem" style="flex:1">
		<Skeleton width="55%" /><Skeleton width="85%" />
	</Stack>
</Stack>
