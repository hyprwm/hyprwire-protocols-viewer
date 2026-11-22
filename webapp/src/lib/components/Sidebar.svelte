<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { shortName } from '../protocol/names';
	import Ident from './Ident.svelte';
	import type { NavGroup } from '../protocol/types';

	let { groups }: { groups: NavGroup[] } = $props();

	let filter = $state('');

	const visible = $derived.by(() => {
		const needle = filter.trim().toLowerCase();
		return groups
			.map((g) => ({
				...g,
				protocols: g.protocols.filter((p) => p.toLowerCase().includes(needle))
			}))
			.filter((g) => g.protocols.length);
	});
</script>

<nav>
	<input
		type="search"
		placeholder="Filter protocols…"
		aria-label="Filter protocols"
		bind:value={filter}
	/>

	{#each visible as group (group.name)}
		<h2>{group.name || 'other'}</h2>

		<ul>
			{#each group.protocols as protocol (protocol)}
				<li>
					<a
						href={resolve('/[protocol]', { protocol })}
						title={protocol}
						aria-current={page.params.protocol === protocol ? 'page' : undefined}
					>
						<Ident name={shortName(protocol, group.name)} />
					</a>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="empty">No protocols match "{filter}"</p>
	{/each}
</nav>

<style>
	input {
		width: 100%;
		margin: 1rem 0 0.5rem;
		padding: 0.4rem 0.6rem;
		font: inherit;
		font-size: 0.9rem;
		color: var(--text);
		background: var(--bg);
		border: 1px solid var(--border);
		border-radius: var(--radius);
	}

	input:focus {
		outline: 2px solid var(--accent);
		outline-offset: -1px;
	}

	h2 {
		margin: 1rem 0 0.25rem;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-muted);
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: block;
		padding: 0.2rem 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.85rem;
		color: var(--text);
		border-radius: var(--radius);
		overflow-wrap: anywhere;
	}

	a:hover {
		text-decoration: none;
		background: var(--bg-hover);
	}

	a[aria-current='page'] {
		color: var(--accent);
		background: var(--bg-hover);
		font-weight: 700;
	}

	.empty {
		font-size: 0.85rem;
		color: var(--text-muted);
	}
</style>
