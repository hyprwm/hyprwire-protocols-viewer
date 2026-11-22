<script lang="ts">
	import type { Scope } from '../protocol/tokens';
	import RichText from './RichText.svelte';

	let { text, scope }: { text: string; scope?: Scope } = $props();

	const paragraphs = $derived(text ? text.split(/\n\s*\n/) : []);
</script>

{#each paragraphs as paragraph, i (i)}
	<p><RichText text={paragraph} {scope} /></p>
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
