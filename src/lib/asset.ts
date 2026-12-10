export const BASE_PATH = import.meta.env.BASE_URL || "/Portofolio/";

export function asset(path: string): string {
  const cleanBase = BASE_PATH.endsWith("/") ? BASE_PATH : `${BASE_PATH}/`;
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${cleanBase}${cleanPath}`;
}
