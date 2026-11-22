<script lang="ts">
	import { resolve } from '$app/paths';
	import Description from '#lib/components/Description.svelte';
	import EnumSection from '#lib/components/EnumSection.svelte';
	import Ident from '#lib/components/Ident.svelte';
	import ObjectSection from '#lib/components/ObjectSection.svelte';
	import Outline from '#lib/components/Outline.svelte';
	import { enumId, methodId, objectId } from '#lib/protocol/anchors.ts';
	import { setLinks } from '#lib/protocol/links.ts';
	import type { PageProps } from './$types';

	const SOURCE_REPO = 'https://github.com/hyprwm/hyprwire-protocols/blob/main';

	let { data }: PageProps = $props();

	const protocol = $derived(data.protocol);

	function href(owner: string, id: string) {
		const page = owner === data.protocol.name ? '' : resolve('/[protocol]', { protocol: owner });
		return `${page}#${id}`;
	}

	setLinks({
		object(name) {
			const object = data.objects[name];
			return object && href(object.protocol, objectId(name));
		},

		method(object, name) {
			const owner = data.objects[object];
			return owner?.methods.includes(name)
				? href(owner.protocol, methodId(object, name))
				: undefined;
		},

		enum(name) {
			return data.protocol.enums.some((e) => e.name === name) ? `#${enumId(name)}` : undefined;
		}
	});
</script>

<svelte:head>
	<title>{protocol.name} · hyprwire protocols</title>
</svelte:head>

<div class="page">
	<article class="protocol">
		<header>
			{#if protocol.group}
				<div class="group">{protocol.group}</div>
			{/if}

			<h1>
				<Ident name={protocol.name} />
				<span class="badge">v{protocol.version}</span>
			</h1>

			<a class="source" href="{SOURCE_REPO}/{protocol.source}">View XML source ↗</a>

			<Description text={protocol.description} />
		</header>

		{#each protocol.objects as object (object.name)}
			<ObjectSection {object} />
		{/each}

		{#if protocol.enums.length}
			<section class="enums" id="enums">
				<h2>Enums</h2>

				{#each protocol.enums as spec (spec.name)}
					<EnumSection {spec} />
				{/each}
			</section>
		{/if}

		{#if protocol.copyright}
			<details class="copyright">
				<summary>Copyright</summary>
				<pre>{protocol.copyright}</pre>
			</details>
		{/if}
	</article>

	<aside class="outline">
		<Outline {protocol} />
	</aside>
</div>

<style>
	.page {
		display: grid;
		grid-template-columns: minmax(0, 60rem) 15rem;
		gap: 3rem;
	}

	.outline {
		position: sticky;
		top: 2rem;
		align-self: start;
		max-height: calc(100vh - 4rem);
		overflow-y: auto;
	}

	@media (width < 1280px) {
		.page {
			grid-template-columns: minmax(0, 60rem);
		}

		.outline {
			display: none;
		}
	}

	.group {
		font-family: var(--font-mono);
		font-size: 0.85rem;
		color: var(--text-muted);
	}

	h1 {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		margin: 0.25rem 0 0.5rem;
		font-family: var(--font-mono);
		font-size: clamp(1.3rem, 5vw, 1.75rem);
		overflow-wrap: anywhere;
	}

	.source {
		display: inline-block;
		margin-bottom: 1rem;
		font-size: 0.9rem;
	}

	.enums {
		margin: 3rem 0;
	}

	.enums h2 {
		margin: 0 0 1rem;
		padding-bottom: 0.5rem;
		font-size: 1.35rem;
		border-bottom: 1px solid var(--border);
	}

	.copyright {
		margin: 3rem 0 1rem;
		color: var(--text-muted);
	}

	.copyright summary {
		cursor: pointer;
	}

	.copyright pre {
		white-space: pre-wrap;
		font-size: 0.8rem;
	}
</style>
