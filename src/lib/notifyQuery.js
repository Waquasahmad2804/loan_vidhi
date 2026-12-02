/**
 * Client helper — posts lead/query data to the server email API.
 */
export async function notifyQuery(payload) {
  const res = await fetch("/api/notify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Could not register your query. Please try again or call us.");
  }
  return data;
}