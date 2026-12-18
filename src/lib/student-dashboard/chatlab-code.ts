// Only the envelope is recognized here. The viewer validates the contents.
export function isChatLabCode(value: unknown): value is string {
  return typeof value === 'string' && value.length <= 12_000 && /^CL1\.[A-Za-z0-9_-]+$/.test(value);
}
