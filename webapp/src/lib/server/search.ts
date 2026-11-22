import { enumId, methodId, objectId } from '../protocol/anchors';
import type { SearchEntry } from '../protocol/search';
import type { Protocol } from '../protocol/types';

export function buildSearchIndex(protocols: Protocol[]): SearchEntry[] {
	return protocols.flatMap((p): SearchEntry[] => [
		{
			kind: 'protocol',
			name: p.name,
			parent: p.group,
			protocol: p.name,
			summary: p.description.split(/\n\s*\n/)[0]
		},

		...p.objects.flatMap((o): SearchEntry[] => [
			{
				kind: 'object',
				name: o.name,
				parent: p.name,
				protocol: p.name,
				anchor: objectId(o.name),
				summary: o.summary
			},

			...[...o.c2s, ...o.s2c].map((m) => ({
				kind: m.direction,
				name: m.name,
				parent: o.name,
				protocol: p.name,
				anchor: methodId(o.name, m.name),
				summary: m.summary
			}))
		]),

		...p.enums.map((e) => ({
			kind: 'enum' as const,
			name: e.name,
			parent: p.name,
			protocol: p.name,
			anchor: enumId(e.name),
			summary: ''
		}))
	]);
}
