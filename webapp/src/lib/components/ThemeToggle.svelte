<script lang="ts">
	import { onMount } from 'svelte';

	// keep in sync with the inline script in app.html
	const STORAGE_KEY = 'hw-protocols-theme';

	type Theme = 'system' | 'light' | 'dark';

	const NEXT: Record<Theme, Theme> = { system: 'light', light: 'dark', dark: 'system' };

	let theme = $state<Theme>('system');

	// app.html already applied the stored theme before the first paint
	onMount(() => {
		theme = (document.documentElement.dataset.theme as Theme | undefined) ?? 'system';
	});

	function cycle() {
		theme = NEXT[theme];

		if (theme === 'system') {
			delete document.documentElement.dataset.theme;
			localStorage.removeItem(STORAGE_KEY);
		} else {
			document.documentElement.dataset.theme = theme;
			localStorage.setItem(STORAGE_KEY, theme);
		}
	}
</script>

<button onclick={cycle} title="Theme: {theme}" aria-label="Theme: {theme}, switch to {NEXT[theme]}">
	<svg viewBox="0 0 24 24" aria-hidden="true">
		{#if theme === 'light'}
			<circle cx="12" cy="12" r="4" />
			<path
				d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"
			/>
		{:else if theme === 'dark'}
			<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
		{:else}
			<circle cx="12" cy="12" r="8" />
			<path class="fill" d="M12 4a8 8 0 0 1 0 16z" />
		{/if}
	</svg>
</button>

<style>
	button {
		display: grid;
		place-items: center;
		padding: 0.3rem;
		color: var(--text-muted);
		background: none;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		cursor: pointer;
	}

	button:hover {
		color: var(--text);
	}

	svg {
		width: 1.1rem;
		height: 1.1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.fill {
		fill: currentColor;
	}
</style>
