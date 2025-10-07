export function getAnonId(): string {
  let id = localStorage.getItem('dj_anon_id');
  if (!id) { id = crypto.randomUUID(); localStorage.setItem('dj_anon_id', id); }
  return id;
}

export async function fetchStatus(api: string, anonId: string){
  const r = await fetch(`${api}/billing/status?anon_id=${encodeURIComponent(anonId)}`);
  return r.json() as Promise<{ credits: number; unlimited_until: number }>;
}
