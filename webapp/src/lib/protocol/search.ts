import type { Direction } from './types';

export interface SearchEntry {
	kind: 'protocol' | 'object' | 'enum' | Direction;
	name: string;
	/** what the entry belongs to, e.g. the object of a method */
	parent: string;
	protocol: string;
	/** element id on the protocol page */
	anchor?: string;
	summary: string;
}

// lower is better, -1 doesn't match
function rank(entry: SearchEntry, query: string): number {
	const name = entry.name.toLowerCase();

	if (name === query) return 0;

	if (name.startsWith(query)) return 1;

	if (name.includes(query)) return 2;

	if (`${entry.parent}.${entry.name}`.toLowerCase().includes(query)) return 3;

	if (entry.summary.toLowerCase().includes(query)) return 4;

	return -1;
}

export function search(entries: SearchEntry[], query: string, limit = 50): SearchEntry[] {
	const q = query.trim().toLowerCase();

	if (!q) return [];

	return entries
		.map((entry) => ({ entry, rank: rank(entry, q) }))
		.filter((r) => r.rank >= 0)
		.sort((a, b) => a.rank - b.rank)
		.slice(0, limit)
		.map((r) => r.entry);
}
