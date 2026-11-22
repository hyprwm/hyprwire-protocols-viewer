import { error } from '@sveltejs/kit';
import { loadProtocols } from '#lib/server/protocols.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = async () =>
	(await loadProtocols()).map(({ name }) => ({ protocol: name }));

export const load: PageServerLoad = async ({ params }) => {
	const protocols = await loadProtocols();
	const protocol = protocols.find((p) => p.name === params.protocol);

	if (!protocol) error(404, `There is no protocol named ${params.protocol}`);

	// every object with its protocol and method names, for cross-protocol links
	const objects: Record<string, { protocol: string; methods: string[] }> = Object.fromEntries(
		protocols.flatMap((p) =>
			p.objects.map((o) => [
				o.name,
				{ protocol: p.name, methods: [...o.c2s, ...o.s2c].map((m) => m.name) }
			])
		)
	);

	return { protocol, objects };
};
