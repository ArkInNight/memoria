export function slugify(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  // Fully non-ascii names (e.g. "Зима") produce an empty slug; fall back to
  // the raw name so convention-based asset URLs stay reachable on disk.
  return slug || name;
}
