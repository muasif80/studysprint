const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** True for a canonical uuid string. Route params are checked with this before any query. */
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}
