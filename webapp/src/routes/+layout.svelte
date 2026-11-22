<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Search from '#lib/components/Search.svelte';
	import Sidebar from '#lib/components/Sidebar.svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { afterNavigate } from '$app/navigation';
	import { asset, resolve } from '$app/paths';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	// only used on narrow screens, where the nav is collapsed by default
	let navOpen = $state(false);

	afterNavigate(() => (navOpen = false));
</script>

<svelte:head>
	<!-- sizes keeps chrome from preferring the ico over the svg -->
	<link rel="icon" href={asset('favicon.ico')} sizes="32x32" />
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href={asset('apple-touch-icon.png')} />
</svelte:head>

<div class="app">
	<aside class="sidebar">
		<div class="top">
			<a class="brand" href={resolve('/')}>hyprwire <span>protocols</span></a>

			<div class="actions">
				<Search />
				<ThemeToggle />

				<button
					class="menu"
					aria-label="Toggle navigation"
					aria-expanded={navOpen}
					onclick={() => (navOpen = !navOpen)}
				>
					☰
				</button>
			</div>
		</div>

		<div class="nav" class:open={navOpen}>
			<Sidebar groups={data.groups} />
		</div>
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

	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.brand {
		font-family: var(--font-mono);
		font-size: 1rem;
		font-weight: 700;
		white-space: nowrap;
		color: var(--text);
		text-decoration: none;
	}

	.brand span {
		color: var(--accent);
	}

	.actions {
		display: flex;
		gap: 0.4rem;
	}

	.menu {
		display: none;
		padding: 0.1rem 0.5rem;
		font-size: 1.1rem;
		color: var(--text);
		background: none;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		cursor: pointer;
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
			padding: 0.75rem 1rem;
			border-right: none;
			border-bottom: 1px solid var(--border);
		}

		.menu {
			display: block;
		}

		.nav:not(.open) {
			display: none;
		}
	}
</style>
