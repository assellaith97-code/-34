/**
 * script.js — JavaScript для динамических страниц
 *
 * Функции:
 * - loadStoreData()     — загрузка товаров из MySQL через PHP API
 * - renderProducts()    — рендер карточек через forEach
 * - renderCategories()  — рендер категорий через forEach
 * - handleSearch()      — живой поиск с debounce
 * - addToCartJS()       — добавление в корзину
 * - removeFromCart()    — удаление из корзины
 * - filterByCategory()  — фильтрация товаров
 * - sortProducts()      — сортировка
 * - openProductModal()  — модальное окно товара
 * - initScrollAnimations() — IntersectionObserver
 */

const API_URL = '/api/script.php';
const Store = { products: [], cart: [], searchQuery: '' };

// ═══ API: GET/POST запросы к PHP ═══
async function apiGet(action, params = {}) {
    const q = new URLSearchParams({action, ...params});
    const r = await fetch(API_URL + '?' + q);
    const j = await r.json();
    return j.success ? j.data : null;
}

// ═══ Загрузка данных из MySQL ═══
async function loadStoreData() {
    const data = await apiGet('all');
    if (data) {
        Store.products = data.products || [];
        // renderCategories(), renderProducts()
    }
}

// ═══ Поиск с debounce ═══
const handleSearch = debounce(async (query) => {
    if (query.length < 2) { renderProducts(Store.products); return; }
    // Сначала ищем локально
    const local = Store.products.filter(p =>
        p.name.includes(query) || p.description.includes(query)
    );
    renderProducts(local.length ? local : await apiGet('search',{q:query}) || []);
}, 250);

// ═══ Корзина ═══
function addToCartJS(id) {
    const p = Store.products.find(x => x.id === id);
    const ex = Store.cart.find(i => i.id === id);
    if (ex) ex.qty++; else Store.cart.push({id:p.id,name:p.name,price:p.price,qty:1});
    saveCart(); updateBadge(); renderCartModal();
    showNotification(p.image + ' ' + p.name + ' добавлен');
}

// ═══ forEach рендер товаров ═══
function renderProducts(products) {
    const el = document.getElementById('products-grid');
    el.innerHTML = '';
    products.forEach(p => {
        el.innerHTML += '<div class="card">'
            + '<span class="img">' + p.image + '</span>'
            + '<h3>' + p.name + '</h3>'
            + '<p>' + p.price + ' ₽</p>'
            + '<button onclick="addToCartJS(\''+p.id+'\')">В корзину</button>'
            + '</div>';
    });
}

// ═══ Инициализация ═══
document.addEventListener('DOMContentLoaded', async () => {
    await loadStoreData();
    const input = document.getElementById('search-input');
    if (input) input.addEventListener('input', e => handleSearch(e.target.value));
    initScrollAnimations();
});