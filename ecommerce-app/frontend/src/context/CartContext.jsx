import { createContext, useContext, useState, useEffect } from 'react';
import { getCart, addToCart, updateCartItem, removeFromCart } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const fetchCart = async () => {
    if (!user) { setCart(null); setCartCount(0); return; }
    try {
      const { data } = await getCart();
      setCart(data);
      setCartCount(data.items?.reduce((sum, i) => sum + i.quantity, 0) || 0);
    } catch (err) {
      console.error('Failed to fetch cart', err);
    }
  };

  useEffect(() => { fetchCart(); }, [user]);

  const addItem = async (productId, quantity = 1) => {
    const { data } = await addToCart({ productId, quantity });
    setCart(data);
    setCartCount(data.items?.reduce((sum, i) => sum + i.quantity, 0) || 0);
  };

  const updateItem = async (itemId, quantity) => {
    const { data } = await updateCartItem(itemId, quantity);
    setCart(data);
    setCartCount(data.items?.reduce((sum, i) => sum + i.quantity, 0) || 0);
  };

  const removeItem = async (itemId) => {
    const { data } = await removeFromCart(itemId);
    setCart(data);
    setCartCount(data.items?.reduce((sum, i) => sum + i.quantity, 0) || 0);
  };

  return (
    <CartContext.Provider value={{ cart, cartCount, fetchCart, addItem, updateItem, removeItem }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
