const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:7071";

// ——— Token helpers (will be useful when owner login is added) ———
export function getToken() {
  return localStorage.getItem("authToken"); // optional if you add JWT later
}

function authHeaders(extra = {}) {
  const token = getToken();
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra,
  };
}

// ——— Generic callers ———
export async function apiGet(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "GET",
    headers: authHeaders({ Accept: "application/json" }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function apiPostJson(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: authHeaders({
      "Content-Type": "application/json",
      Accept: "application/json",
    }),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function apiPutJson(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "PUT",
    headers: authHeaders({
      "Content-Type": "application/json",
      Accept: "application/json",
    }),
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function apiDelete(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return true;
}

// ——— Multipart (for image uploads) ———
export async function apiPostForm(path, formData) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: authHeaders(), // do NOT set Content-Type; browser will set boundary
    body: formData,
  });
  if (!res.ok) throw new Error(await res.text());
  // If backend returns JSON, parse it. If it returns plain text, adjust here.
  try { return await res.json(); } catch { return await res.text(); }
}
