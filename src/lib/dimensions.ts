export function slugify(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function beltSizeSlug(value: string): string {
  return slugify(value.replace(/×/g, "x").replace(/½/g, "half").replace(/["']/g, ""));
}

export function comparisonSlug(left: string, right: string): string {
  return `${slugify(left)}-vs-${slugify(right)}`;
}

export function dimensionSearchSlug(value: string): string {
  return slugify(value.replace(/×/g, "x").replace(/\s+/g, "-"));
}

export function safeSlug(value: string | null | undefined, fallback = "item"): string {
  return value ? slugify(value) || fallback : fallback;
}
