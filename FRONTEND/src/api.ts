import axios from "axios";

// Base = uvijek isti origin (https://elizabeta.runasp.net/)
const apiBase = `${window.location.origin}/`;

export const api = axios.create({
  baseURL: apiBase,
  headers: {
    "Accept": "application/json",              // <<< VAŽNO
    "Content-Type": "application/json"
  },
  // ako postoji star cache/proxy, isključi ga
  validateStatus: (status) => status >= 200 && status < 300 // samo 2xx
});

// Helper da SVE rute budu apsolutne /api/...
export const url = (p: string) => {
  const s = p.startsWith("/") ? p : `/${p}`;
  return s.replace(/^\/+/, "/"); // normalizira npr. "api/..." -> "/api/..."
};
