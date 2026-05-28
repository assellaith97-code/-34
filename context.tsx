// 4 контекста с localStorage и MySQL-синхронизацией

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadStore);
  const [apiOnline, setApiOnline] = useState(false);

  useEffect(() => {
    (async () => {
      const online = await api.ping();
      setApiOnline(online);
      if (online) {
        const data = await api.getAll();
        if (data) setState(data); // from MySQL
      }
    })();
  }, []);

  useEffect(() => {
    localStorage.setItem('tz-store', JSON.stringify(state));
  }, [state]);

  // CRUD operations:
  // updateConfig, updateHero, addCategory, updateCategory,
  // deleteCategory, addProduct, updateProduct, deleteProduct
}

export function CartProvider({ children }) {
  // addToCart, removeFromCart, updateQuantity, clearCart
  // totalItems, totalPrice
}

export function FavoritesProvider({ children }) {
  // addFavorite, removeFavorite, updateNote, isFavorite, clearFavorites
}

export function RecentProvider({ children }) {
  // addRecent, clearRecent (up to 12 items)
}