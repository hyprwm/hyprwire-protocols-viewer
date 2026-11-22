<script lang="ts">
	let { text }: { text: string } = $props();

	const paragraphs = $derived(text ? text.split(/\n\s*\n/) : []);
</script>

{#each paragraphs as paragraph, i (i)}
	<p>{paragraph}</p>
{/each}

<style>
	p {
		margin: 0 0 0.75em;
		max-width: 80ch;
	}

	p:last-child {
		margin-bottom: 0;
	}
</style>
