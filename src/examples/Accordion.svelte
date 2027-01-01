<script lang="ts">
	import { Accordion } from '#lib';
	const questions = [
		['Can I customize it?', 'Override tokens or use your own styles.'],
		['Does it support SSR?', 'Yes, including hydration with stable IDs.'],
		['Do I need Tailwind?', 'The theme uses plain CSS.']
	];
</script>

<Accordion.Root type="single">
	{#each questions as [question, answer] (question)}
		<Accordion.Item value={question}>
			<Accordion.Header>
				<Accordion.Trigger>{question}</Accordion.Trigger>
			</Accordion.Header><Accordion.Content>{answer}</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>
