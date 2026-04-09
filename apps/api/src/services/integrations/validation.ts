/**
 * Validates credential field maps without logging or exposing values.
 */

export function validateCredentialFields(
  requiredFieldIds: readonly string[],
  fields: Record<string, string>,
):
  | { ok: true; normalized: Record<string, string> }
  | { ok: false; error: string } {
  if (!fields || typeof fields !== "object") {
    return { ok: false, error: "fields must be an object" };
  }

  const allowed = new Set<string>(requiredFieldIds);
  const unknown = Object.keys(fields).filter((k) => !allowed.has(k));
  if (unknown.length > 0) {
    return { ok: false, error: "Unknown or disallowed field keys" };
  }

  const normalized: Record<string, string> = {};
  const missing: string[] = [];

  for (const id of requiredFieldIds) {
    const raw = fields[id];
    if (raw === undefined || raw === null) {
      missing.push(id);
      continue;
    }
    const v = String(raw).trim();
    if (v.length === 0) {
      missing.push(id);
      continue;
    }
    normalized[id] = v;
  }

  if (missing.length > 0) {
    return { ok: false, error: "Missing or empty required credential fields" };
  }

  return { ok: true, normalized };
}
