import { json } from '@sveltejs/kit';
import { loadProtocols } from '#lib/server/protocols.ts';
import { buildSearchIndex } from '#lib/server/search.ts';
import type { RequestHandler } from './$types';

// endpoints don't inherit page options from +layout.ts
export const prerender = true;

export const GET: RequestHandler = async () => json(buildSearchIndex(await loadProtocols()));
