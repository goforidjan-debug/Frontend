const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export default async function authFetch(path, options = {}) {
  try {
    const shop = new URLSearchParams(window.location.search).get("shop");

    const res = await fetch(`${BACKEND_URL}/api${path}`, {
      headers: {
        "Content-Type": "application/json",
        "x-shopify-shop-domain": shop,
      },
      ...options,
    });

    return await res.json();
  } catch (err) {
    console.log("authFetch error:", err);
    return null;
  }
}