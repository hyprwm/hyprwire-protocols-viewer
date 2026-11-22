import { createContext } from 'svelte';

// Each returns an href, or undefined if the target doesn't exist
export interface Links {
	/** an object, which may live in another protocol */
	object(name: string): string | undefined;
	/** a method of an object, which may live in another protocol */
	method(object: string, name: string): string | undefined;
	/** an enum of the current protocol */
	enum(name: string): string | undefined;
}

export const [getLinks, setLinks] = createContext<Links>();
