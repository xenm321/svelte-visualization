export async function loadJson<T = unknown>(url: string, delay = 0): Promise<T> {
  const res = await fetch(url);
  if (delay) {
    await sleep(delay * 1000);
  }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
