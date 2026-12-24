import { useEffect, useState } from 'react';
import {
  type CartItem,
  type Product,
  PRODUCTS,
  type RestockSubscription,
} from '../data/products';
import CartSheet from './CartSheet';
import NotifyDialog from './NotifyDialog';
import ProductCard from './ProductCard';

export default function ProductSection() {
  const [openCardId, setOpenCardId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notifyProduct, setNotifyProduct] = useState<Product | null>(null);
  const [subscriptions, setSubscriptions] = useState<RestockSubscription[]>([]);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (!openCardId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isCartOpen && !notifyProduct) {
        setOpenCardId(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [openCardId, isCartOpen, notifyProduct]);

  const handleToggleOpen = (productId: string) => {
    setOpenCardId((current) => (current === productId ? null : productId));
  };

  const handleAddToCart = (product: Product) => {
    if (product.soldOut) return;
    setCartItems((prev) => {
      if (prev.some((item) => item.productId === product.id)) {
        return prev;
      }
      return [...prev, { productId: product.id, quantity: 1 }];
    });
    setOpenCardId(null);
    setAnnouncement(`${product.name} added to cart.`);
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleSubscribe = (productId: string, email: string) => {
    setSubscriptions((prev) => {
      const next = [
        ...prev.filter((entry) => entry.productId !== productId || entry.email !== email),
        {
          productId,
          email,
          createdAt: new Date().toISOString(),
        },
      ];
      try {
        window.localStorage.setItem('noklu-restock-alerts', JSON.stringify(next));
      } catch {
        // Ignore storage quota or privacy mode errors
      }
      return next;
    });
    const match = PRODUCTS.find((p) => p.id === productId);
    if (match) {
      setAnnouncement(`Back-in-stock alert saved for ${match.name}.`);
    }
  };

  return (
    <section
      id="products"
      aria-label="Pre-order boxes"
      className="products-section-bg scroll-mt-[72px] w-full px-5 py-7"
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="flex flex-col gap-5">
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isOpen={openCardId === product.id}
            isInCart={cartItems.some((item) => item.productId === product.id)}
            onToggleOpen={handleToggleOpen}
            onAddToCart={handleAddToCart}
            onViewCart={() => setIsCartOpen(true)}
            onNotifyMe={(selected) => setNotifyProduct(selected)}
          />
        ))}
      </div>

      <CartSheet
        isOpen={isCartOpen}
        items={cartItems}
        products={PRODUCTS}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveItem}
      />

      <NotifyDialog
        product={notifyProduct}
        onClose={() => setNotifyProduct(null)}
        onSubscribe={handleSubscribe}
      />
    </section>
  );
}
