// Element ids used for in-page links, e.g. #hp_hyprtavern_core_manager_v1.get_bus_object

export const objectId = (object: string) => object;

export const methodId = (object: string, method: string) => `${object}.${method}`;

export const enumId = (name: string) => `enum.${name}`;

export const enumValueId = (name: string, value: string) => `enum.${name}.${value}`;
