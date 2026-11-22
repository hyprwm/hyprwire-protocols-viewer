<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>hyprwire protocols</title>
</svelte:head>

<h1>hyprwire protocols</h1>

<ul>
	{#each data.protocols as protocol (protocol.name)}
		<li>{protocol.group}/{protocol.name}</li>
	{/each}
</ul>
