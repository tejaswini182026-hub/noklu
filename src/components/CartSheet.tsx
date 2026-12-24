import { useEffect } from 'react';
import { Trash2, X } from 'lucide-react';
import { type CartItem, formatPrice, type Product } from '../data/products';

interface CartSheetProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  onClose: () => void;
  onRemoveItem: (productId: string) => void;
}

export default function CartSheet({
  isOpen,
  items,
  products,
  onClose,
  onRemoveItem,
}: CartSheetProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is CartItem & { product: Product } => entry !== null);

  const subtotal = resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price * entry.quantity,
    0,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-dialog-title"
        className="w-full max-w-[430px] rounded-t-[16px] bg-[#5A1020] border-t-[4px] border-dashed border-[#F2B31B] px-5 pt-5 pb-6 text-[#FFF6F4]"
      >
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#FFF6F4]/20">
          <h2
            id="cart-dialog-title"
            className="font-display font-bold text-[26px] leading-none text-[#FFF6F4] m-0"
          >
            Your pre-order cart
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="w-10 h-10 rounded-[6px] flex items-center justify-center text-[#FFF6F4] bg-transparent border border-[#FFF6F4]/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {resolvedItems.length === 0 ? (
          <p className="font-body text-[14px] text-[#FFF6F4] py-6 m-0 text-center">
            No boxes added yet.
          </p>
        ) : (
          <div className="mt-4 flex flex-col gap-3">
            {resolvedItems.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="rounded-[8px] bg-[#FFF6F4] border-2 border-dashed border-[#B0154F] p-2.5 flex items-center gap-3 text-[#2A0A12]"
              >
                <div className="w-[46px] h-[68px] shrink-0 overflow-hidden rounded-[4px] flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain block"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-[20px] leading-none text-[#5A1020] m-0 truncate">
                    {product.name}
                  </p>
                  <p className="font-body text-[12.5px] text-[#2A0A12] m-0 mt-1 tabular-nums">
                    {product.description}, {formatPrice(product.price, product.currencySymbol)}
                    {quantity > 1 ? ` × ${quantity}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(product.id)}
                  aria-label={`Remove ${product.name} from cart`}
                  className="w-9 h-9 shrink-0 rounded-[6px] flex items-center justify-center text-[#B0154F] bg-transparent border border-[#B0154F]/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B0154F]"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}

            <div className="flex items-center justify-between pt-3 border-t border-[#FFF6F4]/20">
              <span className="font-body font-semibold text-[14px] text-[#FFF6F4]">
                Subtotal
              </span>
              <span className="font-display font-bold text-[24px] leading-none text-[#F2B31B] tabular-nums">
                {formatPrice(subtotal)}
              </span>
            </div>

            <p className="font-body text-[12.5px] leading-[1.35] text-[#FFF6F4]/85 m-0">
              Checkout is not connected yet. No payment or order will be processed.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="w-full h-[46px] rounded-[6px] bg-[#F2B31B] text-[#2A0A12] font-display font-bold text-[19px] leading-none flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF6F4]"
            >
              Keep browsing
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
