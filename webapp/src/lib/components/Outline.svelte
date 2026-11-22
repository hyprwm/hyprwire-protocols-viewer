<script lang="ts">
	import { enumId, methodId, objectId } from '../protocol/anchors';
	import type { Protocol } from '../protocol/types';
	import Ident from './Ident.svelte';

	let { protocol }: { protocol: Protocol } = $props();
</script>

<nav aria-label="On this page">
	<h2>On this page</h2>

	<ul>
		{#each protocol.objects as object (object.name)}
			<li>
				<a class="object" href="#{objectId(object.name)}"><Ident name={object.name} /></a>

				<ul>
					{#each [...object.c2s, ...object.s2c] as method (method.direction + method.name)}
						<li>
							<a class={method.direction} href="#{methodId(object.name, method.name)}">
								{method.name}
							</a>
						</li>
					{/each}
				</ul>
			</li>
		{/each}

		{#if protocol.enums.length}
			<li>
				<a class="object" href="#enums">Enums</a>

				<ul>
					{#each protocol.enums as spec (spec.name)}
						<li><a href="#{enumId(spec.name)}">{spec.name}</a></li>
					{/each}
				</ul>
			</li>
		{/if}
	</ul>
</nav>

<style>
	h2 {
		margin: 0 0 0.5rem;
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

	ul ul {
		margin: 0.15rem 0 0.6rem;
		padding-left: 0.6rem;
		border-left: 1px solid var(--border);
	}

	a {
		display: block;
		padding: 0.05rem 0;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: var(--text-muted);
		overflow-wrap: anywhere;
	}

	a:hover {
		color: var(--text);
		text-decoration: none;
	}

	.object {
		font-weight: 700;
		color: var(--text);
	}

	.c2s::before,
	.s2c::before {
		content: '';
		display: inline-block;
		width: 0.4rem;
		height: 0.4rem;
		margin-right: 0.4rem;
		vertical-align: middle;
		border-radius: 50%;
	}

	.c2s::before {
		background: var(--c2s);
	}

	.s2c::before {
		background: var(--s2c);
	}
</style>
