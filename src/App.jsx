import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/navigation/Navbar';
import CartSidebar from './components/layout/CartSidebar';
import Footer from './components/layout/Footer';
import Shop from './pages/Shop';
import Packages from './pages/Packages';
import About from './pages/About';
import Checkout from './pages/Checkout';
import Policy from './pages/Policy';
import AttarDetail from './pages/AttarDetail';

const CART_KEY = 'deeniyat-cart-v1';

// Restore the cart after a refresh. Anything malformed is ignored.
function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && item.id && Number.isFinite(Number(item.finalPrice)))
      .map((item) => ({
        ...item,
        finalPrice: Number(item.finalPrice),
        quantity: Math.max(1, Math.floor(Number(item.quantity)) || 1),
      }));
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable (private mode) — cart just won't persist */
    }
  }, [cart]);

  // New page, start at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Each cart line is unique by id; adding the same thing again raises its quantity.
  const handleAddToCart = (item) => {
    setCart((prev) => {
      const exists = prev.some((line) => line.id === item.id);
      if (exists) {
        return prev.map((line) => (line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleChangeQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((line) => (line.id === id ? { ...line, quantity: line.quantity + delta } : line))
        .filter((line) => line.quantity > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((line) => line.id !== id));
  };

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        cartItemsCount={cartCount}
        onCartOpen={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Shop onAddToCart={handleAddToCart} searchQuery={searchQuery} />} />
          <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} searchQuery={searchQuery} />} />
          <Route path="/packages" element={<Packages onAddToCart={handleAddToCart} searchQuery={searchQuery} />} />
          <Route path="/about" element={<About />} />
          <Route path="/attar/:id" element={<AttarDetail onAddToCart={handleAddToCart} />} />
          <Route path="/policy" element={<Policy />} />
          <Route path="/checkout" element={<Checkout cartItems={cart} onClearCart={() => setCart([])} />} />
        </Routes>
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onChangeQuantity={handleChangeQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
