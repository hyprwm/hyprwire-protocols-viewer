import { error } from '@sveltejs/kit';
import { loadProtocols } from '#lib/server/protocols.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = async () =>
	(await loadProtocols()).map(({ name }) => ({ protocol: name }));

export const load: PageServerLoad = async ({ params }) => {
	const protocols = await loadProtocols();
	const protocol = protocols.find((p) => p.name === params.protocol);

	if (!protocol) error(404, `There is no protocol named ${params.protocol}`);

	// object name -> name of the protocol defining it, for cross-protocol links
	const objects: Record<string, string> = Object.fromEntries(
		protocols.flatMap((p) => p.objects.map((o) => [o.name, p.name]))
	);

	return { protocol, objects };
};
