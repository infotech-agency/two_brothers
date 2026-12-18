export async function api(
  path,
  { method = "GET", body, token, guestId, signal } = {},
) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = "Bearer " + token;
  if (guestId) headers["x-guest-id"] = guestId;
  const response = await fetch("/store-api/" + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
    cache: "no-store",
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success !== true) {
    throw Object.assign(
      new Error(
        result?.message || "The store is unavailable. Please try again.",
      ),
      { status: response.status },
    );
  }
  return result.data;
}

export function query(values) {
  return new URLSearchParams(
    Object.entries(values).filter(([, value]) => value !== "" && value != null),
  ).toString();
}

export const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

export const productURL = (product) =>
  "/shop/" + encodeURIComponent(product.slug || product._id);
