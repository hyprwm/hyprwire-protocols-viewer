<script lang="ts">
	import type { Method } from '../protocol/types';
	import ObjectRef from './ObjectRef.svelte';
	import TypeRef from './TypeRef.svelte';

	let { method, id }: { method: Method; id: string } = $props();

	// put each arg on its own line when the signature gets too long to read in one
	const multiline = $derived(
		method.name.length +
			(method.returns?.length ?? 0) +
			method.args.reduce((n, a) => n + a.name.length + (a.enum ?? a.type).length + 4, 0) >
			80
	);
</script>

<code class="signature" class:multiline>
	<a class="name" href="#{id}">{method.name}</a>({#each method.args as arg, i (arg.name)}<span
			class="arg"
		>
			{arg.name}: <TypeRef {arg} />{i < method.args.length - 1 ? ', ' : ''}
		</span>{/each}){#if method.returns}&nbsp;→ <ObjectRef name={method.returns} />{/if}
</code>

<style>
	.signature {
		display: block;
		font-size: 0.95rem;
		overflow-wrap: anywhere;
	}

	.name {
		color: var(--text);
		font-weight: 700;
	}

	.multiline .arg {
		display: block;
		padding-left: 4ch;
	}
</style>
