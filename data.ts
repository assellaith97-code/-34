import { StoreState } from './types';

export const defaultStoreData: StoreState = {
  config: {
    storeName: 'TechZone',
    tagline: 'Мир технологий в твоих руках',
    currency: '\u20bd',
    contactEmail: 'info@techzone.ru',
    contactPhone: '+7 (800) 123-45-67',
    address: '\u041c\u043e\u0441\u043a\u0432\u0430, \u0443\u043b. \u0422\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0438\u0447\u0435\u0441\u043a\u0430\u044f, \u0434. 42',
  },
  hero: {
    title: '\u041d\u043e\u0432\u0435\u0439\u0448\u0438\u0435 \u0433\u0430\u0434\u0436\u0435\u0442\u044b 2025',
    subtitle: '\u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u043f\u0435\u0440\u0435\u0434\u043e\u0432\u044b\u0435 \u0442\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0438\u0438...',
    buttonText: '\u041f\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u043a\u0430\u0442\u0430\u043b\u043e\u0433',
    badge: '\ud83d\udd25 \u041d\u043e\u0432\u0430\u044f \u043a\u043e\u043b\u043b\u0435\u043a\u0446\u0438\u044f',
  },
  categories: [
    { id: 'smartphones', name: '\u0421\u043c\u0430\u0440\u0442\u0444\u043e\u043d\u044b', icon: '\ud83d\udcf1', description: '\u0424\u043b\u0430\u0433\u043c\u0430\u043d\u0441\u043a\u0438\u0435 \u0441\u043c\u0430\u0440\u0442\u0444\u043e\u043d\u044b', color: 'from-blue-500 to-cyan-400' },
    { id: 'laptops', name: '\u041d\u043e\u0443\u0442\u0431\u0443\u043a\u0438', icon: '\ud83d\udcbb', description: '\u0414\u043b\u044f \u0440\u0430\u0431\u043e\u0442\u044b \u0438 \u0433\u0435\u0439\u043c\u0438\u043d\u0433\u0430', color: 'from-purple-500 to-pink-400' },
    { id: 'tablets', name: '\u041f\u043b\u0430\u043d\u0448\u0435\u0442\u044b', icon: '\ud83d\udccb', description: '\u0414\u043b\u044f \u0442\u0432\u043e\u0440\u0447\u0435\u0441\u0442\u0432\u0430', color: 'from-green-500 to-emerald-400' },
    { id: 'audio', name: '\u0410\u0443\u0434\u0438\u043e', icon: '\ud83c\udfa7', description: '\u041d\u0430\u0443\u0448\u043d\u0438\u043a\u0438 \u0438 \u043a\u043e\u043b\u043e\u043d\u043a\u0438', color: 'from-orange-500 to-yellow-400' },
    { id: 'wearables', name: '\u041d\u043e\u0441\u0438\u043c\u044b\u0435', icon: '\u231a', description: '\u0423\u043c\u043d\u044b\u0435 \u0447\u0430\u0441\u044b', color: 'from-red-500 to-rose-400' },
    { id: 'accessories', name: '\u0410\u043a\u0441\u0435\u0441\u0441\u0443\u0430\u0440\u044b', icon: '\ud83d\udd0c', description: '\u0417\u0430\u0440\u044f\u0434\u043a\u0438 \u0438 \u0447\u0435\u0445\u043b\u044b', color: 'from-indigo-500 to-violet-400' },
  ],
  products: [
    { id: 'p1', name: 'iPhone 16 Pro Max', price: 129990, oldPrice: 149990, image: '\ud83d\udcf1', category: 'smartphones', rating: 4.9, reviews: 2340, stock: 45, featured: true, specs: ['\u0427\u0438\u043f A18 Pro','256 \u0413\u0411','6.9\" OLED','48 \u041c\u041f \u043a\u0430\u043c\u0435\u0440\u0430','USB-C'], description: '\u0421\u0430\u043c\u044b\u0439 \u043f\u0440\u043e\u0434\u0432\u0438\u043d\u0443\u0442\u044b\u0439 iPhone' },
    // ... 15 more products
  ],
};