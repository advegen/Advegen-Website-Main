type Runtime = typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
};

export function readServerEnv(name: string): string | undefined {
  const runtime = globalThis as Runtime;
  const value = runtime.process?.env?.[name];
  if (value && value.length > 0) return value;
  if (import.meta.env.DEV) {
    const buildEnv = import.meta.env as unknown as Record<string, string | undefined>;
    const devValue = buildEnv[name];
    if (typeof devValue === 'string' && devValue.length > 0) return devValue;
  }
  return undefined;
}
