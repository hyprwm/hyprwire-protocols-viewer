<script lang="ts">
	import { tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { search, type SearchEntry } from '../protocol/search';

	let dialog: HTMLDialogElement;
	let input: HTMLInputElement;
	let list = $state<HTMLUListElement>();

	let entries = $state<SearchEntry[]>([]);
	let query = $state('');
	let selected = $state(0);

	const results = $derived(search(entries, query));

	async function open() {
		dialog.showModal();
		input.select();

		// fetched once, on first use
		if (!entries.length)
			entries = (await (await fetch(resolve('/search.json'))).json()) as SearchEntry[];
	}

	function href(entry: SearchEntry) {
		const page = resolve('/[protocol]', { protocol: entry.protocol });
		return entry.anchor ? `${page}#${entry.anchor}` : page;
	}

	async function select(index: number) {
		selected = Math.max(0, Math.min(results.length - 1, index));

		await tick();
		list?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
	}

	function onInputKey(e: KeyboardEvent) {
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			void select(selected + (e.key === 'ArrowDown' ? 1 : -1));
		} else if (e.key === 'Enter' && results[selected]) {
			dialog.close();
			// eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved in href()
			void goto(href(results[selected]));
		}
	}

	function onWindowKey(e: KeyboardEvent) {
		const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;

		if (((e.ctrlKey || e.metaKey) && e.key === 'k') || (e.key === '/' && !typing)) {
			e.preventDefault();
			void open();
		}
	}
</script>

<svelte:window onkeydown={onWindowKey} />

<button class="trigger" onclick={open} title="Search (Ctrl+K)" aria-label="Search">
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<circle cx="11" cy="11" r="7" />
		<path d="m20 20-4-4" />
	</svg>
</button>

<dialog bind:this={dialog} closedby="any" aria-label="Search">
	<input
		type="text"
		autocomplete="off"
		spellcheck="false"
		placeholder="Search protocols, objects, methods and enums…"
		aria-label="Search"
		role="combobox"
		aria-controls="search-results"
		aria-expanded={results.length > 0}
		bind:this={input}
		bind:value={query}
		oninput={() => (selected = 0)}
		onkeydown={onInputKey}
	/>

	{#if query.trim()}
		<ul id="search-results" role="listbox" bind:this={list}>
			{#each results as entry, i (entry.kind + entry.parent + entry.name)}
				<li role="option" aria-selected={i === selected} onmousemove={() => (selected = i)}>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved in href() -->
					<a href={href(entry)} onclick={() => dialog.close()}>
						<span class="kind {entry.kind}">{entry.kind}</span>
						<span class="name">{entry.name}</span>
						<span class="parent">{entry.parent}</span>
						{#if entry.summary}
							<span class="summary">{entry.summary}</span>
						{/if}
					</a>
				</li>
			{:else}
				<li class="empty">No results for "{query.trim()}"</li>
			{/each}
		</ul>
	{/if}
</dialog>

<style>
	.trigger {
		display: grid;
		place-items: center;
		padding: 0.3rem;
		color: var(--text-muted);
		background: none;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		cursor: pointer;
	}

	.trigger:hover {
		color: var(--text);
	}

	svg {
		width: 1.1rem;
		height: 1.1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
	}

	dialog {
		width: min(42rem, 94vw);
		margin-top: 12vh;
		padding: 0;
		color: var(--text);
		background: var(--bg-raised);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		box-shadow: 0 1rem 3rem rgb(0 0 0 / 0.35);
	}

	dialog::backdrop {
		background: rgb(0 0 0 / 0.45);
	}

	input {
		width: 100%;
		padding: 0.9rem 1rem;
		font: inherit;
		color: var(--text);
		background: none;
		border: none;
		border-bottom: 1px solid var(--border);
		outline: none;
	}

	ul {
		max-height: 60vh;
		margin: 0;
		padding: 0.4rem;
		overflow-y: auto;
		list-style: none;
	}

	a {
		display: grid;
		grid-template-columns: 4.5rem minmax(0, 1fr) auto;
		column-gap: 0.75rem;
		padding: 0.45rem 0.6rem;
		color: var(--text);
		border-radius: var(--radius);
	}

	a:hover {
		text-decoration: none;
	}

	[aria-selected='true'] a {
		background: var(--selection);
	}

	.kind {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 700;
		line-height: 1.6rem;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.kind.c2s {
		color: var(--c2s);
	}

	.kind.s2c {
		color: var(--s2c);
	}

	.kind.protocol {
		color: var(--accent);
	}

	.name {
		font-family: var(--font-mono);
		font-weight: 700;
		overflow-wrap: anywhere;
	}

	.parent {
		max-width: 16rem;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		line-height: 1.6rem;
		color: var(--text-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.summary {
		grid-column: 2 / -1;
		font-size: 0.85rem;
		color: var(--text-muted);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.empty {
		padding: 0.6rem;
		color: var(--text-muted);
	}
</style>
