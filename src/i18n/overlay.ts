// The locale dimension of the data files in src/data/.
//
// English is the source. A locale holds an overlay: a sparse copy that has only
// the translated fields. `applyOverlay` puts the overlay on top of the English
// value, so a field without a translation shows the English text.
//
// Keep this file free of imports. The tests read it.

/** The same shape as `T`, with every field optional at every depth. */
export type Overlay<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]?: Overlay<T[K]> }
    : T;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Merge an overlay into a base value. An object merges field by field. An
 * array or a plain value in the overlay replaces the base value whole.
 */
export function applyOverlay<T>(base: T, overlay: Overlay<T> | undefined): T {
  if (overlay === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(overlay)) return overlay as T;
  const merged: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(overlay)) {
    merged[key] = applyOverlay(base[key], value as never);
  }
  return merged as T;
}

/** Apply an overlay, keyed by `slug`, to a list of records. */
export function applyOverlayToList<T extends { slug: string }>(
  base: T[],
  overlay: Record<string, Overlay<T>> | undefined,
): T[] {
  if (!overlay) return base;
  return base.map((item) => applyOverlay(item, overlay[item.slug]));
}

/** Apply an overlay to a record of records. */
export function applyOverlayToRecord<T>(
  base: Record<string, T>,
  overlay: Record<string, Overlay<T>> | undefined,
): Record<string, T> {
  if (!overlay) return base;
  return Object.fromEntries(
    Object.entries(base).map(([key, value]) => [key, applyOverlay(value, overlay[key])]),
  );
}
