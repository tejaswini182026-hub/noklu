import { Check } from 'lucide-react';
import { formatPrice, type Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  isOpen: boolean;
  isInCart: boolean;
  onToggleOpen: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onViewCart: () => void;
  onNotifyMe: (product: Product) => void;
}

export default function ProductCard({
  product,
  isOpen,
  isInCart,
  onToggleOpen,
  onAddToCart,
  onViewCart,
  onNotifyMe,
}: ProductCardProps) {
  const priceLabel = formatPrice(product.price, product.currencySymbol);
  const subtitleText = `${product.description}, ${priceLabel}`;

  const handlePrimaryAction = () => {
    if (product.soldOut) {
      onNotifyMe(product);
      return;
    }
    if (isInCart) {
      onViewCart();
      return;
    }
    onAddToCart(product);
  };

  return (
    <article
      className="product-card-perspective w-full"
      aria-label={product.name}
    >
      <div
        className={`product-card-inner grid w-full ${
          isOpen ? 'is-flipped' : ''
        }`}
      >
        {/* Front Face: Default / Added to cart / Sold out */}
        <div
          aria-hidden={isOpen}
          className="product-card-face col-start-1 row-start-1 w-full rounded-[10px] bg-[#FFF6F4] border-2 border-dashed border-[#B0154F] p-[14px] flex items-center gap-[14px]"
        >
          <button
            type="button"
            tabIndex={isOpen ? -1 : 0}
            aria-expanded={isOpen}
            aria-label={`View details for ${product.name}`}
            onClick={() => onToggleOpen(product.id)}
            className="shrink-0 w-[86px] h-[148px] bg-[#FFF6F4] rounded-[4px] overflow-hidden flex items-center justify-center p-0 border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B0154F]"
          >
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-contain block"
            />
          </button>

          <div className="flex-1 min-w-0 flex flex-col justify-center gap-[8px]">
            <button
              type="button"
              tabIndex={isOpen ? -1 : 0}
              aria-expanded={isOpen}
              onClick={() => onToggleOpen(product.id)}
              className="w-full text-left bg-transparent p-0 border-0 cursor-pointer rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B0154F]"
            >
              <h3 className="font-display font-bold text-[27px] leading-[1.0] text-[#5A1020] m-0">
                {product.name}
              </h3>
              <p className="font-body font-normal text-[13.5px] leading-[1.25] text-[#2A0A12] m-0 mt-[5px] tabular-nums">
                {subtitleText}
              </p>
              {product.soldOut && (
                <p className="font-body font-semibold text-[13px] leading-[1.2] text-[#B0154F] m-0 mt-[6px]">
                  Sold out
                </p>
              )}
            </button>

            <button
              type="button"
              tabIndex={isOpen ? -1 : 0}
              onClick={handlePrimaryAction}
              className={`w-full min-h-[44px] px-3 rounded-[6px] font-display font-bold text-[18px] leading-none flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                product.soldOut
                  ? 'bg-[#736669] text-[#FFF6F4] text-[16px] focus-visible:outline-[#5A1020]'
                  : isInCart
                    ? 'bg-[#5A1020] text-[#FFF6F4] text-[17px] focus-visible:outline-[#B0154F]'
                    : 'bg-[#B0154F] text-[#FFF6F4] focus-visible:outline-[#5A1020]'
              }`}
            >
              {product.soldOut ? (
                'Tell me when it’s back'
              ) : isInCart ? (
                <>
                  <Check
                    aria-hidden="true"
                    className="w-4 h-4 shrink-0"
                    strokeWidth={3}
                  />
                  <span>Added. View cart</span>
                </>
              ) : (
                'Pre-order box'
              )}
            </button>
          </div>
        </div>

        {/* Back Face: Opened card (magenta with yellow button) */}
        <div
          aria-hidden={!isOpen}
          className="product-card-face product-card-back col-start-1 row-start-1 w-full rounded-[10px] bg-[#B0154F] p-[18px] flex flex-col justify-between gap-[14px]"
        >
          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            aria-expanded={isOpen}
            aria-label={`Close details for ${product.name}`}
            onClick={() => onToggleOpen(product.id)}
            className="w-full text-left bg-transparent p-0 border-0 cursor-pointer rounded-[4px] flex flex-col gap-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B]"
          >
            <h3 className="font-display font-bold text-[28px] leading-[1.0] text-[#FFF6F4] m-0">
              {product.name}
            </h3>
            <div className="font-body font-normal text-[13.5px] leading-[1.4] text-[#FFF6F4] flex flex-col">
              <span>Taste: {product.taste}</span>
              <span>Ingredients: {product.ingredients}</span>
              <span>
                Pack: {product.packCount} pouches, {product.volume} each
              </span>
              {product.soldOut && (
                <span className="font-semibold text-[#F2B31B] mt-1">
                  Sold out
                </span>
              )}
            </div>
          </button>

          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            onClick={handlePrimaryAction}
            className={`w-full h-[46px] px-4 rounded-[6px] font-display font-bold text-[19px] leading-none flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              product.soldOut
                ? 'bg-[#736669] text-[#FFF6F4] text-[17px] focus-visible:outline-[#FFF6F4]'
                : isInCart
                  ? 'bg-[#5A1020] text-[#FFF6F4] text-[18px] focus-visible:outline-[#F2B31B]'
                  : 'bg-[#F2B31B] text-[#2A0A12] focus-visible:outline-[#FFF6F4]'
            }`}
          >
            {product.soldOut ? (
              'Tell me when it’s back'
            ) : isInCart ? (
              <>
                <Check
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0"
                  strokeWidth={3}
                />
                <span>Added. View cart</span>
              </>
            ) : (
              'Pre-order box'
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
