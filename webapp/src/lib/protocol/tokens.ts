import type { Links } from './links';

export interface Token {
	text: string;
	href?: string;
	code?: boolean;
}

/** what's nearby the text, used to recognize bare method and arg names */
export interface Scope {
	object?: string;
	args?: string[];
}

// `code`, identifier or identifier.member
const PATTERN = /`([^`]+)`|([A-Za-z_]\w*)(?:\.([A-Za-z_]\w*))?/g;

function wordTokens(word: string, links: Links, scope: Scope): Token[] {
	const href = links.object(word) ?? links.enum(word);

	if (href) return [{ text: word, href }];

	// bare names without an underscore are too likely to be plain english, e.g. name or ready
	if (!word.includes('_')) return [{ text: word }];

	const method = scope.object && links.method(scope.object, word);

	if (method) return [{ text: word, href: method }];

	if (scope.args?.includes(word)) return [{ text: word, code: true }];

	return [{ text: word }];
}

function memberTokens(word: string, member: string, links: Links, scope: Scope): Token[] {
	const href = links.method(word, member);

	if (href) return [{ text: `${word}.${member}`, href }];

	return [...wordTokens(word, links, scope), { text: `.${member}` }];
}

/** splits prose into text, code and links to known identifiers */
export function tokenize(text: string, links: Links, scope: Scope = {}): Token[] {
	const tokens: Token[] = [];

	const push = (token: Token) => {
		const last = tokens[tokens.length - 1];

		if (last && !last.href && !last.code && !token.href && !token.code) last.text += token.text;
		else tokens.push(token);
	};

	let end = 0;

	for (const match of text.matchAll(PATTERN)) {
		const [whole, code, word, member] = match;

		push({ text: text.slice(end, match.index) });
		end = match.index + whole.length;

		if (code !== undefined) push({ text: code, code: true });
		else if (member !== undefined) memberTokens(word, member, links, scope).forEach(push);
		else wordTokens(word, links, scope).forEach(push);
	}

	push({ text: text.slice(end) });

	return tokens.filter((t) => t.text);
}
