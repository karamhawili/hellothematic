const BASE_URL = "https://staging-api-2.hellothematic.com/api/v2";

console.log(process.env);

async function request<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Accept: "application/json",
      Authorization: `${process.env.NEXT_PUBLIC_BEARER_TOKEN}`,
    },
  });
  if (!res.ok) throw new Error(`HTTP Error: Status ${res.status}`);
  return res.json() as Promise<T>;
}

export { request };
