<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<h1>hyprwire protocols</h1>

<ul>
	{#each data.protocols as protocol (protocol.name)}
		<li>{protocol.group}/{protocol.name}</li>
	{/each}
</ul>
