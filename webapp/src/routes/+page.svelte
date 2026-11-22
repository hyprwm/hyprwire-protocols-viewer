<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>hyprwire protocols</title>
</svelte:head>

<h1>hyprwire protocols</h1>

<ul>
	{#each data.protocols as protocol (protocol.name)}
		<li>
			<a href={resolve('/[protocol]', { protocol: protocol.name })}>
				{protocol.group}/{protocol.name}
			</a>
		</li>
	{/each}
</ul>
