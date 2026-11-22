import { DOMParser, onErrorStopParsing, type Element } from '@xmldom/xmldom';
import type { Arg, Direction, Enum, Method, ProtocolObject, ProtocolSpec } from '../protocol/types';

// Mirrors the semantics of hyprwire's scanner (hyprwire/scanner/main.cpp)

function children(el: Element, tag: string): Element[] {
	return [...el.children].filter((c) => c.tagName === tag);
}

function child(el: Element, tag: string): Element | undefined {
	return children(el, tag)[0];
}

function attr(el: Element, name: string): string {
	return el.getAttribute(name) ?? '';
}

function intAttr(el: Element, name: string): number | undefined {
	return el.hasAttribute(name) ? Number(attr(el, name)) : undefined;
}

// same rules as pugixml's as_bool()
function boolAttr(el: Element, name: string): boolean {
	return /^[1tTyY]/.test(attr(el, name));
}

// strips the XML indentation and surrounding blank lines
function dedent(text: string): string {
	const lines = text.split('\n').map((l) => l.trimEnd());

	while (lines.length && !lines[0]) lines.shift();

	while (lines.length && !lines[lines.length - 1]) lines.pop();

	const indent = Math.min(...lines.filter((l) => l).map((l) => l.search(/\S/)));
	return lines.map((l) => l.slice(indent)).join('\n');
}

function parseDescription(el: Element): { summary: string; description: string } {
	const description = child(el, 'description');
	return {
		summary: description ? attr(description, 'summary') : '',
		description: dedent(description?.textContent ?? '')
	};
}

function parseArg(el: Element): Arg {
	const type = attr(el, 'type');
	const array = type.startsWith('array ');
	const base = array ? type.slice('array '.length) : type;

	return {
		name: attr(el, 'name'),
		type: base,
		array,
		enum: base === 'enum' ? attr(el, 'interface') : undefined,
		allowNull: boolAttr(el, 'allow_null'),
		summary: attr(el, 'summary')
	};
}

// opcodes are assigned per direction, in document order
function parseMethods(object: Element, direction: Direction): Method[] {
	return children(object, direction).map((el, opcode) => ({
		name: attr(el, 'name'),
		direction,
		opcode,
		since: intAttr(el, 'since'),
		destructor: boolAttr(el, 'destructor'),
		...parseDescription(el),
		args: children(el, 'arg').map(parseArg),
		returns: child(el, 'returns')?.getAttribute('iface') ?? undefined
	}));
}

function parseObject(el: Element): ProtocolObject {
	return {
		name: attr(el, 'name'),
		version: intAttr(el, 'version') ?? 1,
		...parseDescription(el),
		c2s: parseMethods(el, 'c2s'),
		s2c: parseMethods(el, 's2c')
	};
}

function parseEnum(el: Element): Enum {
	return {
		name: attr(el, 'name'),
		values: children(el, 'value').map((v) => ({
			idx: intAttr(v, 'idx') ?? 0,
			name: attr(v, 'name'),
			description: attr(v, 'description')
		}))
	};
}

export function parseProtocol(xml: string): ProtocolSpec {
	const doc = new DOMParser({ onError: onErrorStopParsing }).parseFromString(xml, 'text/xml');
	const root = doc.documentElement;

	if (root?.tagName !== 'protocol') throw new Error('root element is not <protocol>');

	return {
		name: attr(root, 'name'),
		version: intAttr(root, 'version') ?? 1,
		description: dedent(child(root, 'description')?.textContent ?? ''),
		copyright: dedent(child(root, 'copyright')?.textContent ?? ''),
		objects: children(root, 'object').map(parseObject),
		enums: children(root, 'enum').map(parseEnum)
	};
}
