<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { resolve } from '$app/paths';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app">
	<aside class="sidebar">
		<a class="brand" href={resolve('/')}>hyprwire <span>protocols</span></a>
	</aside>

	<main>
		{@render children()}
	</main>
</div>

<style>
	.app {
		display: grid;
		grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
		min-height: 100vh;
	}

	.sidebar {
		position: sticky;
		top: 0;
		height: 100vh;
		overflow-y: auto;
		padding: 1.25rem 1rem;
		background: var(--bg-raised);
		border-right: 1px solid var(--border);
	}

	.brand {
		display: block;
		font-family: var(--font-mono);
		font-size: 1.1rem;
		font-weight: 700;
		color: var(--text);
		text-decoration: none;
	}

	.brand span {
		color: var(--accent);
	}

	main {
		padding: 2rem clamp(1rem, 4vw, 3rem);
	}

	@media (width < 900px) {
		.app {
			grid-template-columns: minmax(0, 1fr);
		}

		.sidebar {
			position: static;
			height: auto;
			border-right: none;
			border-bottom: 1px solid var(--border);
		}
	}
</style>
