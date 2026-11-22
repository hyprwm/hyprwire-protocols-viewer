export type Direction = 'c2s' | 's2c';

export interface Arg {
	name: string;
	/** base wire type, e.g. varchar, uint, enum */
	type: string;
	array: boolean;
	/** enum name, only for enum args */
	enum?: string;
	allowNull: boolean;
	summary: string;
}

export interface Method {
	name: string;
	direction: Direction;
	/** index within its direction, in document order */
	opcode: number;
	since?: number;
	destructor: boolean;
	summary: string;
	description: string;
	args: Arg[];
	/** object created by this method */
	returns?: string;
}

export interface ProtocolObject {
	name: string;
	version: number;
	summary: string;
	description: string;
	c2s: Method[];
	s2c: Method[];
}

export interface EnumValue {
	idx: number;
	name: string;
	description: string;
}

export interface Enum {
	name: string;
	values: EnumValue[];
}

/** everything contained in a protocol XML file */
export interface ProtocolSpec {
	name: string;
	version: number;
	description: string;
	copyright: string;
	objects: ProtocolObject[];
	enums: Enum[];
}

export interface NavGroup {
	name: string;
	protocols: string[];
}

export interface Protocol extends ProtocolSpec {
	/** subdirectory within protocols/, e.g. hyprtavern */
	group: string;
	/** path relative to the protocols repo root */
	source: string;
}
