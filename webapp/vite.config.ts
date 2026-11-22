import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), 'HW_');

	// e.g. HW_BASE_PATH=/wire to serve the site from https://example.org/wire/
	const basePath = (env.HW_BASE_PATH ?? '').replace(/\/+$/, '') as '' | `/${string}`;

	return {
		plugins: [
			sveltekit({
				compilerOptions: {
					// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},

				adapter: adapter({ fallback: '404.html' }),

				paths: { base: basePath }
			})
		]
	};
});
