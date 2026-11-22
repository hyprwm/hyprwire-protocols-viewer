import { loadProtocols } from '#lib/server/protocols.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const protocols = await loadProtocols();

	const summaries = Object.fromEntries(
		protocols.map((p) => [
			p.name,
			{
				version: p.version,
				intro: p.description.split(/\n\s*\n/)[0],
				objects: p.objects.length,
				enums: p.enums.length
			}
		])
	);

	return { summaries };
};
