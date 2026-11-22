/** hp_hyprtavern_core_v1 in group hyprtavern -> core_v1 */
export function shortName(name: string, group: string): string {
	const prefix = `hp_${group}_`;
	return group && name.startsWith(prefix) ? name.slice(prefix.length) : name;
}
