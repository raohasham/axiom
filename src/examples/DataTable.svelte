<script lang="ts">
	import { DataTable, type Column } from '#lib';
	const rows = [
		{ id: 'web', project: 'Website', visits: 421 },
		{ id: 'docs', project: 'Docs', visits: 763 },
		{ id: 'api', project: 'API', visits: 215 }
	];
	const columns: Column<(typeof rows)[number]>[] = [
		{
			key: 'project',
			header: 'Project',
			value: (r) => r.project,
			compare: (a, b) => a.project.localeCompare(b.project)
		},
		{
			key: 'visits',
			header: 'Visits',
			value: (r) => r.visits,
			align: 'end',
			compare: (a, b) => a.visits - b.visits
		}
	];
</script>

<DataTable caption="Project usage" {columns} {rows} rowKey={(row) => row.id} />
