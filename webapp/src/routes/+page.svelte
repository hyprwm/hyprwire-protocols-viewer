<script lang="ts">
	import { resolve } from '$app/paths';
	import Ident from '#lib/components/Ident.svelte';
	import { shortName } from '#lib/protocol/names.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
</script>

<svelte:head>
	<title>hyprwire protocols</title>
</svelte:head>

<header>
	<h1>hyprwire protocols</h1>

	<p>
		Reference for the protocols in
		<a href="https://github.com/hyprwm/hyprwire-protocols">hyprwire-protocols</a>, generated from
		their XML specs.
	</p>

	<p class="legend">
		<span class="c2s">c2s</span> client → server requests
		<span class="s2c">s2c</span> server → client events
	</p>
</header>

{#each data.groups as group (group.name)}
	<section id={group.name}>
		<h2>{group.name || 'other'}</h2>

		<div class="cards">
			{#each group.protocols as protocol (protocol)}
				{@const summary = data.summaries[protocol]}

				<a class="card" href={resolve('/[protocol]', { protocol })}>
					<div class="title">
						<strong><Ident name={shortName(protocol, group.name)} /></strong>
						<span class="badge">v{summary.version}</span>
					</div>

					<code><Ident name={protocol} /></code>

					<p>{summary.intro}</p>

					<small>
						{plural(summary.objects, 'object')} · {plural(summary.enums, 'enum')}
					</small>
				</a>
			{/each}
		</div>
	</section>
{/each}

<style>
	header {
		max-width: 60rem;
		margin-bottom: 2.5rem;
	}

	h1 {
		margin: 0 0 0.75rem;
		font-family: var(--font-mono);
		font-size: 2rem;
	}

	.legend {
		font-size: 0.9rem;
		color: var(--text-muted);
	}

	.legend span {
		margin: 0 0.25rem 0 0.75rem;
		font-family: var(--font-mono);
		font-weight: 700;
		text-transform: uppercase;
	}

	.legend span:first-child {
		margin-left: 0;
	}

	.c2s {
		color: var(--c2s);
	}

	.s2c {
		color: var(--s2c);
	}

	h2 {
		margin: 0 0 1rem;
		font-size: 0.8rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-muted);
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
		gap: 1rem;
		max-width: 80rem;
	}

	.card {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 1rem 1.1rem;
		color: var(--text);
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		transition: border-color 0.15s;
	}

	.card:hover {
		text-decoration: none;
		border-color: var(--accent);
	}

	.title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 1.05rem;
	}

	.title strong {
		min-width: 0;
	}

	.title .badge {
		flex-shrink: 0;
	}

	code {
		font-size: 0.8rem;
		color: var(--text-muted);
		overflow-wrap: anywhere;
	}

	.card p {
		margin: 0.25rem 0;
		font-size: 0.9rem;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		overflow: hidden;
	}

	small {
		margin-top: auto;
		color: var(--text-muted);
	}
</style>
