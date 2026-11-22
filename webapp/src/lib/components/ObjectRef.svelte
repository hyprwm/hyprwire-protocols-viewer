<script lang="ts">
	import { getLinks } from '../protocol/links';

	let { name }: { name: string } = $props();

	const links = getLinks();
	const href = $derived(links.object(name));
</script>

{#if href}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- resolved by setLinks() -->
	<a class="object" {href}>{name}</a>
{:else}
	<span class="object">{name}</span>
{/if}

<style>
	.object {
		font-family: var(--font-mono);
	}
</style>
