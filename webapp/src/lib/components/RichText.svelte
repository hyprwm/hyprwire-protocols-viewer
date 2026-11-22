<script lang="ts">
	import { getLinks } from '../protocol/links';
	import { tokenize, type Scope } from '../protocol/tokens';

	let { text, scope }: { text: string; scope?: Scope } = $props();

	const links = getLinks();
	const tokens = $derived(tokenize(text, links, scope));
</script>

{#each tokens as token, i (i)}
	{#if token.href}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by setLinks() -->
		<a class="ident" href={token.href}>{token.text}</a>
	{:else if token.code}
		<code>{token.text}</code>
	{:else}
		{token.text}
	{/if}
{/each}

<style>
	.ident {
		font-family: var(--font-mono);
		font-size: 0.9em;
	}

	code {
		padding: 0.05em 0.3em;
		background: var(--bg-sunken);
		border-radius: 4px;
	}
</style>
