<script lang="ts">
	import { methodId } from '../protocol/anchors';
	import type { Method } from '../protocol/types';
	import Description from './Description.svelte';
	import RichText from './RichText.svelte';
	import Signature from './Signature.svelte';
	import TypeRef from './TypeRef.svelte';

	let { object, method }: { object: string; method: Method } = $props();

	const id = $derived(methodId(object, method.name));
	const scope = $derived({ object, args: method.args.map((a) => a.name) });
</script>

<article class="method {method.direction}" {id}>
	<div class="badges">
		<span class="direction">{method.direction}</span>
		<span class="badge" title="opcode">#{method.opcode}</span>

		{#if method.destructor}
			<span class="badge">destructor</span>
		{/if}

		{#if method.since}
			<span class="badge">since v{method.since}</span>
		{/if}
	</div>

	<Signature {method} {id} />

	{#if method.summary}
		<p class="summary">{method.summary}</p>
	{/if}

	<Description text={method.description} {scope} />

	{#if method.args.length}
		<div class="table-wrap">
			<table>
				<thead>
					<tr><th>Argument</th><th>Type</th><th>Description</th></tr>
				</thead>
				<tbody>
					{#each method.args as arg (arg.name)}
						<tr>
							<td><code>{arg.name}</code></td>
							<td><TypeRef {arg} /></td>
							<td><RichText text={arg.summary} {scope} /></td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</article>

<style>
	.method {
		margin: 0 0 1rem;
		padding: 0.9rem 1.1rem;
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-left: 3px solid var(--direction);
		border-radius: var(--radius);
	}

	.c2s {
		--direction: var(--c2s);
	}

	.s2c {
		--direction: var(--s2c);
	}

	.badges {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin-bottom: 0.4rem;
	}

	.direction {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		color: var(--direction);
	}

	.summary {
		margin: 0.5rem 0;
		font-weight: 600;
	}

	.table-wrap {
		margin-top: 0.75rem;
	}

	th:nth-child(1),
	th:nth-child(2) {
		width: 30%;
	}
</style>
