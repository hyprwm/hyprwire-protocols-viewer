// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	/** absolute path to the hyprwire-protocols checkout, see vite.config.ts */
	const __HW_PROTOCOLS_DIR__: string;
}

export {};
