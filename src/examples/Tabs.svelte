<script lang="ts">
	import { Tabs } from '#lib';
</script>

<Tabs.Root value="overview">
	<Tabs.List aria-label="Project">
		<Tabs.Trigger value="overview">Overview</Tabs.Trigger><Tabs.Trigger value="activity">
			Activity
		</Tabs.Trigger><Tabs.Trigger value="settings">Settings</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="overview">4 active projects</Tabs.Content><Tabs.Content value="activity">
		3 updates today
	</Tabs.Content><Tabs.Content value="settings">Private workspace</Tabs.Content>
</Tabs.Root>
