import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { homedir } from 'node:os';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';

// The protocols dir lives outside of vite's root, so it has to be watched manually
function reloadOnProtocolChange(dir: string): Plugin {
	return {
		name: 'hw-reload-on-protocol-change',
		configureServer(server) {
			server.watcher.add(dir);
			server.watcher.on('all', (_event, file) => {
				if (file.startsWith(dir) && file.endsWith('.xml')) server.hot.send({ type: 'full-reload' });
			});
		}
	};
}

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), 'HW_');

	// e.g. HW_PROTOCOLS_DIR=~/GitHub/hyprwire-protocols, relative paths are relative to webapp/
	const protocolsDir = path.resolve(
		import.meta.dirname,
		(env.HW_PROTOCOLS_DIR || '../subprojects/hyprwire-protocols').replace(/^~(?=\/|$)/, homedir())
	);

	// e.g. HW_BASE_PATH=/wire to serve the site from https://example.org/wire/
	const basePath = (env.HW_BASE_PATH ?? '').replace(/\/+$/, '') as '' | `/${string}`;

	return {
		define: {
			__HW_PROTOCOLS_DIR__: JSON.stringify(protocolsDir)
		},

		plugins: [
			reloadOnProtocolChange(protocolsDir),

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
