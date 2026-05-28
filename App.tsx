import { useState } from 'react';
import { StoreProvider, CartProvider, FavoritesProvider, RecentProvider } from './context';
import Storefront from './components/Storefront';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  if (isAdmin) {
    return (
      <StoreProvider>
        <CartProvider>
          <FavoritesProvider>
            <RecentProvider>
              <AdminPanel onClose={() => setIsAdmin(false)} />
            </RecentProvider>
          </FavoritesProvider>
        </CartProvider>
      </StoreProvider>
    );
  }

  return (
    <StoreProvider>
      <CartProvider>
        <FavoritesProvider>
          <RecentProvider>
            <Storefront onAdmin={() => setIsAdmin(true)} />
          </RecentProvider>
        </FavoritesProvider>
      </CartProvider>
    </StoreProvider>
  );
}