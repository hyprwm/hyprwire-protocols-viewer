import { dev } from '$app/env';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Protocol } from '../protocol/types';
import { parseProtocol } from './parse';

const PROTOCOLS_DIR = path.join(__HW_PROTOCOLS_DIR__, 'protocols');

async function listFiles(): Promise<string[]> {
	let files: string[];

	try {
		files = await readdir(PROTOCOLS_DIR, { recursive: true });
	} catch (e) {
		throw new Error(
			`Cannot read ${PROTOCOLS_DIR}. Run "git submodule update --init", or point HW_PROTOCOLS_DIR at a hyprwire-protocols checkout.`,
			{ cause: e }
		);
	}

	const xmls = files.filter((f) => f.endsWith('.xml'));

	if (!xmls.length) throw new Error(`No protocol XMLs found in ${PROTOCOLS_DIR}`);

	return xmls;
}

async function readProtocol(file: string): Promise<Protocol> {
	try {
		const group = path.dirname(file);
		return {
			...parseProtocol(await readFile(path.join(PROTOCOLS_DIR, file), 'utf8')),
			group: group === '.' ? '' : group,
			source: path.join('protocols', file)
		};
	} catch (e) {
		throw new Error(`Failed to parse ${file}`, { cause: e });
	}
}

async function readProtocols(): Promise<Protocol[]> {
	const protocols = await Promise.all((await listFiles()).map(readProtocol));
	return protocols.sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name));
}

let cache: Promise<Protocol[]> | undefined;

// re-read on every request in dev, so XML edits show up on reload
export function loadProtocols(): Promise<Protocol[]> {
	if (dev) return readProtocols();

	return (cache ??= readProtocols());
}
