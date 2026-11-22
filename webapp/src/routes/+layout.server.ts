import type { NavGroup } from '#lib/protocol/types.ts';
import { loadProtocols } from '#lib/server/protocols.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async () => {
	const groups: NavGroup[] = [];

	// protocols come sorted by group
	for (const { name, group } of await loadProtocols()) {
		let current = groups.at(-1);

		if (current?.name !== group) groups.push((current = { name: group, protocols: [] }));

		current.protocols.push(name);
	}

	return { groups };
};
