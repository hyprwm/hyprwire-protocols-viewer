<script lang="ts">
	import { enumId, enumValueId } from '../protocol/anchors';
	import type { Enum } from '../protocol/types';
	import Ident from './Ident.svelte';
	import RichText from './RichText.svelte';

	let { spec }: { spec: Enum } = $props();

	const id = $derived(enumId(spec.name));
</script>

<section class="enum" {id}>
	<h3><a href="#{id}"><Ident name={spec.name} /></a></h3>

	<div class="table-wrap">
		<table>
			<thead>
				<tr><th>Value</th><th>Name</th><th>Description</th></tr>
			</thead>
			<tbody>
				{#each spec.values as value (value.name)}
					<tr id={enumValueId(spec.name, value.name)}>
						<td><code>{value.idx}</code></td>
						<td><code>{value.name}</code></td>
						<td><RichText text={value.description} /></td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<style>
	.enum {
		margin: 0 0 1rem;
		padding: 0.9rem 1.1rem;
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: var(--radius);
	}

	h3 {
		margin: 0 0 0.5rem;
		font-family: var(--font-mono);
		font-size: 1rem;
		overflow-wrap: anywhere;
	}

	h3 a {
		color: var(--text);
	}

	th:nth-child(1) {
		width: 15%;
	}

	th:nth-child(2) {
		width: 35%;
	}
</style>
