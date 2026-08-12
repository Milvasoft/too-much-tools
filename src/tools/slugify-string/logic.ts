/**
 * Turn arbitrary text into a URL-safe slug. Pure and local.
 */

export interface SlugOptions {
  separator?: string;
  lowercase?: boolean;
}

export function slugify(input: string, opts: SlugOptions = {}): string {
  const { separator = "-", lowercase = true } = opts;
  let s = input
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip diacritics (combining marks)
    .replace(/[^a-zA-Z0-9]+/g, separator); // non-alphanumerics → separator

  // Collapse repeats and trim leading/trailing separators.
  if (separator) {
    const esc = separator.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    s = s.replace(new RegExp(`${esc}{2,}`, "g"), separator);
    s = s.replace(new RegExp(`^${esc}+|${esc}+$`, "g"), "");
  }
  return lowercase ? s.toLowerCase() : s;
}
