export function createId(): string {
  // Browser-safe UUID without extra deps
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  // Fallback (still unique enough for local usage)
  return `id_${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`;
}