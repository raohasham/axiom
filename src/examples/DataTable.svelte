<script lang="ts">
	import { Badge, Checkbox, DataTable, Stack, type Column } from '#lib';

	const rows = [
		{ id: 'web', project: 'Website', visits: 421, archived: false },
		{ id: 'docs', project: 'Docs', visits: 763, archived: false },
		{ id: 'api', project: 'API', visits: 215, archived: true },
		{ id: 'mobile', project: 'Mobile', visits: 602, archived: false },
		{ id: 'design', project: 'Design', visits: 352, archived: false },
		{ id: 'labs', project: 'Labs', visits: 281, archived: false },
		{ id: 'shop', project: 'Store', visits: 519, archived: false }
	];
	type Project = (typeof rows)[number];
	let showStatus = $state(true);
	let selectedKeys = $state<string[]>([]);
	let page = $state(1);
	const columns: Column<Project>[] = [
		{
			key: 'project',
			header: 'Project',
			value: (r) => r.project,
			compare: (a, b) => a.project.localeCompare(b.project)
		},
		{
			key: 'status',
			header: 'Status',
			value: (r) => (r.archived ? 'Archived' : 'Live'),
			cell: status
		},
		{
			key: 'visits',
			header: 'Visits',
			value: (r) => r.visits,
			align: 'end',
			compare: (a, b) => a.visits - b.visits
		}
	];
	let visible = $derived(
		showStatus ? columns : columns.filter((column) => column.key !== 'status')
	);
</script>

{#snippet status(row: Project)}
	<Badge dot tone={row.archived ? 'neutral' : 'success'}>
		{row.archived ? 'Archived' : 'Live'}
	</Badge>
{/snippet}

<Stack style="width:100%; min-width:0">
	<label><Checkbox bind:checked={showStatus} /> Show status</label>
	<DataTable
		caption="Project usage"
		columns={visible}
		{rows}
		rowKey={(row) => row.id}
		selection={{ rowLabel: (row) => 'Select ' + row.project, isDisabled: (row) => row.archived }}
		bind:selectedKeys
		pagination={{ pageSize: 3 }}
		bind:page
	/>
</Stack>
