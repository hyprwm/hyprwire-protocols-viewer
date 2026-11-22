<script lang="ts">
	import { objectId } from '../protocol/anchors';
	import type { ProtocolObject } from '../protocol/types';
	import Description from './Description.svelte';
	import Ident from './Ident.svelte';
	import MethodCard from './MethodCard.svelte';

	let { object }: { object: ProtocolObject } = $props();

	const id = $derived(objectId(object.name));

	const directions = $derived([
		{ title: 'Requests', hint: 'c2s · client → server', methods: object.c2s },
		{ title: 'Events', hint: 's2c · server → client', methods: object.s2c }
	]);
</script>

<section class="object" {id}>
	<h2>
		<a href="#{id}"><Ident name={object.name} /></a>
		<span class="badge">v{object.version}</span>
	</h2>

	{#if object.summary}
		<p class="summary">{object.summary}</p>
	{/if}

	<Description text={object.description} scope={{ object: object.name }} />

	{#each directions as direction (direction.title)}
		{#if direction.methods.length}
			<h3>{direction.title} <small>{direction.hint}</small></h3>

			{#each direction.methods as method (method.name)}
				<MethodCard object={object.name} {method} />
			{/each}
		{/if}
	{/each}
</section>

<style>
	.object {
		margin: 3rem 0;
	}

	h2 {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.6rem;
		margin: 0 0 0.5rem;
		padding-bottom: 0.5rem;
		font-family: var(--font-mono);
		font-size: 1.35rem;
		border-bottom: 1px solid var(--border);
		overflow-wrap: anywhere;
	}

	h2 a {
		color: var(--text);
	}

	.summary {
		margin: 0 0 0.75rem;
		color: var(--text-muted);
	}

	h3 {
		margin: 1.75rem 0 0.75rem;
		font-size: 1rem;
	}

	h3 small {
		margin-left: 0.4rem;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		font-weight: 400;
		color: var(--text-muted);
	}
</style>
