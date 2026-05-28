const API_URL = 'http://localhost/api/script.php';

async function apiGet(action: string, params = {}) {
  try {
    const q = new URLSearchParams({ action, ...params }).toString();
    const r = await fetch(API_URL + '?' + q);
    if (!r.ok) return null;
    const j = await r.json();
    return j.success ? j.data : null;
  } catch { return null; }
}

async function apiPost(action: string, body: any) {
  try {
    const r = await fetch(API_URL + '?action=' + action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!r.ok) return null;
    return await r.json();
  } catch { return null; }
}

export const api = {
  getAll:        () => apiGet('all'),
  getProducts:  (cat?, sort?) => apiGet('products', { category: cat, sort }),
  getCategories:() => apiGet('categories'),
  getHero:      () => apiGet('hero'),
  getConfig:    () => apiGet('config'),
  search:       (q) => apiGet('search', { q }),
  createOrder:  (d) => apiPost('order', d),
  saveProduct:  (d) => apiPost('save_product', d),
  deleteProduct:(id) => apiPost('delete_product', { id }),
  ping: async () => {
    try {
      const r = await fetch(API_URL + '?action=config',
        { signal: AbortSignal.timeout(3000) });
      return r.ok;
    } catch { return false; }
  },
};