type StoredValue = Record<string, unknown>;

const memory = new Map<string, StoredValue>();

export async function kvSet(key: string, value: StoredValue) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) {
    memory.set(key, value);
    return;
  }

  const response = await fetch(`${url}/set/${encodeURIComponent(key)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(value)
  });
  if (!response.ok) throw new Error(`Could not save ${key}`);
}

export async function kvGet<T extends StoredValue>(key: string): Promise<T | null> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return (memory.get(key) as T) || null;

  const response = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store"
  });
  if (!response.ok) return null;
  // The REST API hands the stored JSON back as a string.
  const data = (await response.json()) as { result?: string | null };
  return data.result ? (JSON.parse(data.result) as T) : null;
}
