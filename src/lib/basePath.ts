export const BASE_PATH = "/goalsperformance-demo";

/** Prefix a public asset path so it works under GitHub Pages basePath. */
export function asset(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
