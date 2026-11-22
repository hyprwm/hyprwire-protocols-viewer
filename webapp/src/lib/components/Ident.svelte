<script lang="ts">
	// an identifier that prefers to line-break after underscores
	let { name }: { name: string } = $props();

	const parts = $derived(name.split('_'));
</script>

<!-- the span keeps it one box, flex parents would otherwise make each part an item -->
<span>
	{#each parts as part, i (i)}{#if i}_<wbr />{/if}{part}{/each}
</span>
