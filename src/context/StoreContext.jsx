import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('bmoveis_favorites', []);
  const [cart, setCart] = useLocalStorage('bmoveis_cart', []);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleFavorite = useCallback(
    (productId) => {
      setFavorites((prev) =>
        prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
      );
    },
    [setFavorites]
  );

  const isFavorite = useCallback((productId) => favorites.includes(productId), [favorites]);

  const addToCart = useCallback(
    (product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.image,
            categoryName: product.categoryName,
            quantity,
          },
        ];
      });
      setIsCartOpen(true);
    },
    [setCart]
  );

  const updateCartQuantity = useCallback(
    (productId, delta) => {
      setCart((prev) =>
        prev
          .map((item) =>
            item.id === productId ? { ...item, quantity: item.quantity + delta } : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    [setCart]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((item) => item.id !== productId));
    },
    [setCart]
  );

  const clearCart = useCallback(() => setCart([]), [setCart]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({
      favorites,
      toggleFavorite,
      isFavorite,
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      setIsCartOpen,
      isFavoritesOpen,
      setIsFavoritesOpen,
      isSearchOpen,
      setIsSearchOpen,
    }),
    [
      favorites,
      toggleFavorite,
      isFavorite,
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      isFavoritesOpen,
      isSearchOpen,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
