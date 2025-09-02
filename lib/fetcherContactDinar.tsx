export async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Gagal mengambil data');
  }
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Gagal mengambil data');
  }
  return json.data as T; // Hanya kembalikan data
}