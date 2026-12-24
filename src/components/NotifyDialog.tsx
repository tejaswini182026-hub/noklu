import { type FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../data/products';

interface NotifyDialogProps {
  product: Product | null;
  onClose: () => void;
  onSubscribe: (productId: string, email: string) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NotifyDialog({
  product,
  onClose,
  onSubscribe,
}: NotifyDialogProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  useEffect(() => {
    setEmail('');
    setError(null);
    setSubmittedEmail(null);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Enter a valid email address.');
      return;
    }
    setError(null);
    onSubscribe(product.id, trimmed);
    setSubmittedEmail(trimmed);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="notify-dialog-title"
        className="w-full max-w-[390px] rounded-[12px] bg-[#FFF6F4] border-2 border-dashed border-[#B0154F] p-5 text-[#2A0A12]"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="notify-dialog-title"
              className="font-display font-bold text-[26px] leading-[1.0] text-[#5A1020] m-0"
            >
              {product.name}
            </h2>
            <p className="font-body text-[13.5px] text-[#2A0A12] m-0 mt-1">
              Tell me when it&rsquo;s back
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notification dialog"
            className="w-9 h-9 shrink-0 rounded-[6px] flex items-center justify-center text-[#5A1020] bg-transparent border border-[#5A1020]/30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B0154F]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submittedEmail ? (
          <div className="mt-4 flex flex-col gap-3">
            <p className="font-body text-[14px] leading-[1.4] text-[#2A0A12] m-0">
              Saved for <span className="font-semibold">{submittedEmail}</span>. Alert
              notifications are not connected to a backend yet.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-[44px] rounded-[6px] bg-[#B0154F] text-[#FFF6F4] font-display font-bold text-[18px] leading-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1020]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3" noValidate>
            <div className="flex flex-col gap-1">
              <label
                htmlFor="restock-email"
                className="font-body font-semibold text-[13px] text-[#5A1020]"
              >
                Email address
              </label>
              <input
                id="restock-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="you@example.com"
                className="w-full h-[44px] px-3 rounded-[6px] bg-white border border-[#5A1020]/35 font-body text-[14px] text-[#2A0A12] focus:outline-none focus:border-[#B0154F]"
              />
              {error && (
                <p role="alert" className="font-body text-[12.5px] text-[#B0154F] m-0">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-[46px] rounded-[6px] bg-[#F2B31B] text-[#2A0A12] font-display font-bold text-[19px] leading-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1020]"
            >
              Notify me
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
