import { createContext } from 'svelte';

export interface Links {
	/** href of an object, which may live in another protocol */
	object(name: string): string | undefined;
}

export const [getLinks, setLinks] = createContext<Links>();
