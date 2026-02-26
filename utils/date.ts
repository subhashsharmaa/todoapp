export function todayYMD(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function isOverdue(dueDateYMD: string | undefined, completed: boolean): boolean {
  if (!dueDateYMD || completed) return false;
  return dueDateYMD < todayYMD();
}

export function formatDueLabel(dueDateYMD: string): string {
  const [y, m, d] = dueDateYMD.split("-");
  return `${d}/${m}/${y}`;
}

export function formatTimeLabel(hm: string): string {
  return hm; // HH:MM (24h). If you want 12h format, tell me.
}