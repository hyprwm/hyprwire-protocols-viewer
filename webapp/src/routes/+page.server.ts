import { loadProtocols } from '#lib/server/protocols.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({
	protocols: (await loadProtocols()).map(({ name, group }) => ({ name, group }))
});
