<script lang="ts">
	import { enumId } from '../protocol/anchors';
	import type { Arg } from '../protocol/types';

	let { arg }: { arg: Arg } = $props();
</script>

<span class="type">
	{#if arg.enum}
		<a href="#{enumId(arg.enum)}">{arg.enum}</a>
	{:else}
		{arg.type}
	{/if}{#if arg.array}[]{/if}{#if arg.allowNull}<span title="may be null">?</span>{/if}
</span>

<style>
	.type {
		font-family: var(--font-mono);
		color: var(--text-muted);
	}
</style>
