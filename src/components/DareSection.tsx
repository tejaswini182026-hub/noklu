import { type FormEvent, useRef, useState } from 'react';
import { Check, Flag, MapPin } from 'lucide-react';
import {
  APPROVED_DARE_WALL,
  DARE_MAX_LENGTH,
  type DareFlowState,
  type DareWallCategory,
  DEMO_ELIGIBLE_ORDER,
  getPublicDareWallEntries,
  submitDare,
  verifyOrderForDare,
} from '../data/dare';

interface DareSectionProps {
  demoEnabled: boolean;
  onScrollToProducts: () => void;
}

const DEMO_FLOW_STATES: Array<{ id: DareFlowState; label: string }> = [
  { id: 'locked', label: 'Locked' },
  { id: 'verify', label: 'Verify' },
  { id: 'write', label: 'Write' },
  { id: 'sent', label: 'Sent' },
  { id: 'picked', label: 'Picked' },
];

function StatusIcon({ category }: { category: DareWallCategory }) {
  if (category === 'event') {
    return <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" strokeWidth={2.4} />;
  }
  if (category === 'milestone') {
    return <Flag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" strokeWidth={2.4} />;
  }
  return <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" strokeWidth={2.8} />;
}

export default function DareSection({
  demoEnabled,
  onScrollToProducts,
}: DareSectionProps) {
  const [flowState, setFlowState] = useState<DareFlowState>('locked');
  const [orderNumber, setOrderNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const [verifiedOrderNumber, setVerifiedOrderNumber] = useState<string | null>(null);
  const [dareText, setDareText] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedDare, setSubmittedDare] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const submittingRef = useRef(false);

  const wallEntries = getPublicDareWallEntries(APPROVED_DARE_WALL);

  const handleVerifySubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isVerifying) return;

    setVerifyError(null);
    setIsVerifying(true);
    try {
      const result = await verifyOrderForDare(orderNumber, phoneNumber, {
        demoMode: demoEnabled,
      });

      if (!result.ok || !result.order?.eligible) {
        const msg =
          result.message ?? 'We could not verify this order. Please check your details.';
        setVerifyError(msg);
        setAnnouncement(msg);
        return;
      }

      setVerifiedOrderNumber(result.order.orderNumber);

      if (result.order.existingDareStatus === 'picked') {
        setFlowState('picked');
        setAnnouncement('Your dare made it!');
      } else if (result.order.existingDareStatus === 'pending') {
        setFlowState('sent');
        setAnnouncement('Dare sent. The crew is reviewing it.');
      } else {
        setFlowState('write');
        setAnnouncement('Order verified. You can now write your dare.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleDareSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    if (!verifiedOrderNumber) {
      setSubmitError('Verify your order before submitting a dare.');
      setFlowState('verify');
      return;
    }

    const trimmed = dareText.trim();
    if (!trimmed) {
      setSubmitError('Write your dare before sending.');
      return;
    }
    if (trimmed.length > DARE_MAX_LENGTH) {
      setSubmitError(`Keep your dare within ${DARE_MAX_LENGTH} characters.`);
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);
    submittingRef.current = true;

    try {
      const result = await submitDare(
        {
          orderNumber: verifiedOrderNumber,
          dareText: trimmed,
        },
        { demoMode: demoEnabled },
      );

      if (!result.ok) {
        const msg = result.message ?? 'Could not send your dare. Please try again.';
        setSubmitError(msg);
        setAnnouncement(msg);
        return;
      }

      setSubmittedDare(trimmed);
      setDareText('');
      setFlowState('sent');
      setAnnouncement('Dare sent. The crew is reviewing it.');
    } finally {
      setIsSubmitting(false);
      submittingRef.current = false;
    }
  };

  const handleDemoStateSelect = (nextState: DareFlowState) => {
    setVerifyError(null);
    setSubmitError(null);
    if (nextState === 'write' && !verifiedOrderNumber) {
      setVerifiedOrderNumber(DEMO_ELIGIBLE_ORDER.orderNumber);
    }
    setFlowState(nextState);
  };

  return (
    <section
      id="dare"
      aria-labelledby="dare-section-heading"
      className="dare-section-bg scroll-mt-[72px] w-full px-5 py-7"
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <h2 id="dare-section-heading" className="sr-only">
        Dare the crew
      </h2>

      {/* Active single-step flow card: LOCKED -> VERIFY -> WRITE -> SENT -> PICKED */}
      <div className="w-full">
        {flowState === 'locked' && (
          <div className="w-full rounded-[10px] bg-[#5A1020] border-2 border-dashed border-[#B0154F] p-[18px] flex flex-col gap-3">
            <h3 className="font-display font-bold text-[28px] leading-[1.0] text-[#FFF6F4] m-0">
              Buyers get to boss us around
            </h3>
            <p className="font-body font-normal text-[14px] leading-[1.35] text-[#FFF6F4] m-0">
              Pre-order a box and your dare could become a stop on the trip.
            </p>
            <button
              type="button"
              onClick={onScrollToProducts}
              className="w-full h-[46px] rounded-[6px] bg-[#F2B31B] text-[#2A0A12] font-display font-bold text-[19px] leading-none flex items-center justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF6F4]"
            >
              Pre-order to unlock
            </button>
            <button
              type="button"
              onClick={() => {
                setVerifyError(null);
                setFlowState('verify');
              }}
              className="self-center font-body font-semibold text-[13px] text-[#FFF6F4] underline underline-offset-4 bg-transparent border-0 p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B] rounded-[4px]"
            >
              Already pre-ordered? Verify order
            </button>
          </div>
        )}

        {flowState === 'verify' && (
          <form
            onSubmit={handleVerifySubmit}
            noValidate
            className="w-full rounded-[10px] bg-[#FFF6F4] border-2 border-dashed border-[#B0154F] p-[18px] flex flex-col gap-3.5 text-[#2A0A12]"
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="dare-order-number"
                className="font-body font-semibold text-[13px] leading-tight text-[#2A0A12]"
              >
                Order number
              </label>
              <input
                id="dare-order-number"
                type="text"
                autoComplete="off"
                placeholder="NK-0000"
                value={orderNumber}
                onChange={(e) => {
                  setOrderNumber(e.target.value);
                  if (verifyError) setVerifyError(null);
                }}
                aria-invalid={Boolean(verifyError)}
                className="w-full h-[46px] px-3.5 rounded-[6px] bg-white border border-[#B0154F]/60 font-body text-[14px] text-[#2A0A12] placeholder:text-[#736669] focus:outline-none focus:border-[#B0154F]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="dare-phone-number"
                className="font-body font-semibold text-[13px] leading-tight text-[#2A0A12]"
              >
                Phone number
              </label>
              <input
                id="dare-phone-number"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="10 digits"
                value={phoneNumber}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10);
                  setPhoneNumber(digitsOnly);
                  if (verifyError) setVerifyError(null);
                }}
                aria-invalid={Boolean(verifyError)}
                className="w-full h-[46px] px-3.5 rounded-[6px] bg-white border border-[#B0154F]/60 font-body text-[14px] text-[#2A0A12] placeholder:text-[#736669] tabular-nums focus:outline-none focus:border-[#B0154F]"
              />
            </div>

            {verifyError && (
              <p
                role="alert"
                className="font-body font-semibold text-[13px] leading-[1.3] text-[#B0154F] m-0"
              >
                {verifyError}
              </p>
            )}

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full h-[46px] rounded-[6px] bg-[#B0154F] text-[#FFF6F4] font-display font-bold text-[19px] leading-none flex items-center justify-center whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1020]"
            >
              {isVerifying ? 'Checking...' : 'Check my order'}
            </button>

            {demoEnabled && (
              <p className="font-body text-[12px] leading-[1.3] text-[#5A1020] m-0 text-center">
                Demo order: <span className="font-semibold">{DEMO_ELIGIBLE_ORDER.orderNumber}</span>{' '}
                / <span className="font-semibold tabular-nums">{DEMO_ELIGIBLE_ORDER.phone}</span>
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                setVerifyError(null);
                setFlowState('locked');
              }}
              className="self-center font-body font-semibold text-[12.5px] text-[#5A1020] underline underline-offset-4 bg-transparent border-0 p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B0154F] rounded-[4px]"
            >
              Back
            </button>
          </form>
        )}

        {flowState === 'write' && (
          <form
            onSubmit={handleDareSubmit}
            noValidate
            className="w-full rounded-[10px] bg-[#FFF6F4] border-2 border-dashed border-[#B0154F] p-[18px] flex flex-col gap-3 text-[#2A0A12]"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="dare-input"
                className="font-body font-semibold text-[13px] leading-tight text-[#2A0A12]"
              >
                Your dare, one line
              </label>
              <input
                id="dare-input"
                type="text"
                maxLength={DARE_MAX_LENGTH}
                placeholder="Make the crew..."
                value={dareText}
                onChange={(e) => {
                  const next = e.target.value.slice(0, DARE_MAX_LENGTH);
                  setDareText(next);
                  if (submitError) setSubmitError(null);
                }}
                aria-describedby="dare-char-count"
                aria-invalid={Boolean(submitError)}
                className="w-full h-[46px] px-3.5 rounded-[6px] bg-white border border-[#B0154F]/60 font-body text-[14px] text-[#2A0A12] placeholder:text-[#736669] focus:outline-none focus:border-[#B0154F]"
              />
              <span
                id="dare-char-count"
                className={`font-body text-[12.5px] leading-none tabular-nums ${
                  dareText.length >= DARE_MAX_LENGTH
                    ? 'font-semibold text-[#B0154F]'
                    : 'text-[#2A0A12]'
                }`}
              >
                {dareText.length} / {DARE_MAX_LENGTH}
              </span>
            </div>

            {submitError && (
              <p
                role="alert"
                className="font-body font-semibold text-[13px] leading-[1.3] text-[#B0154F] m-0"
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-[46px] rounded-[6px] bg-[#B0154F] text-[#FFF6F4] font-display font-bold text-[19px] leading-none flex items-center justify-center whitespace-nowrap cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5A1020]"
            >
              {isSubmitting ? 'Sending...' : 'Send dare'}
            </button>
          </form>
        )}

        {flowState === 'sent' && (
          <div className="w-full rounded-[10px] bg-[#FFF6F4] border-2 border-dashed border-[#B0154F] p-[18px] flex flex-col gap-1.5 text-[#2A0A12]">
            <h3 className="font-display font-bold text-[30px] leading-[1.0] text-[#5A1020] m-0">
              Dare sent
            </h3>
            <p className="font-body font-normal text-[14px] leading-[1.35] text-[#2A0A12] m-0">
              The crew is reviewing it.
            </p>
            {submittedDare && (
              <p className="font-body italic text-[13px] leading-[1.35] text-[#5A1020] m-0 mt-1">
                &ldquo;{submittedDare}&rdquo;
              </p>
            )}
          </div>
        )}

        {flowState === 'picked' && (
          <div className="w-full rounded-[10px] bg-[#F2B31B] border-2 border-dashed border-[#B0154F] p-[18px] flex flex-col gap-1.5 text-[#2A0A12]">
            <h3 className="font-display font-bold text-[30px] leading-[1.0] text-[#2A0A12] m-0">
              Your dare made it!
            </h3>
            <p className="font-body font-normal text-[14px] leading-[1.35] text-[#2A0A12] m-0">
              Watch the map to see it happen.
            </p>
          </div>
        )}
      </div>

      {/* Dev-only state preview switcher (?demo=1 only) */}
      {demoEnabled && (
        <div
          role="group"
          aria-label="Demo dare state switcher"
          className="mt-3 flex flex-wrap items-center justify-center gap-1.5"
        >
          {DEMO_FLOW_STATES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleDemoStateSelect(item.id)}
              className={`min-h-[34px] px-2.5 rounded-[6px] font-display font-bold text-[14px] leading-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B] ${
                flowState === item.id
                  ? 'bg-[#F2B31B] text-[#2A0A12]'
                  : 'bg-[#5A1020] border border-[#FFF6F4]/50 text-[#FFF6F4]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* STATE 6 — Public Dare Wall (approved entries only) */}
      <div className="mt-7 flex flex-col gap-3.5">
        <h3 className="font-display font-bold text-[28px] leading-[1.0] text-[#FFF6F4] m-0">
          Dare wall
        </h3>

        <div className="flex flex-col gap-3.5">
          {wallEntries.map((entry) => (
            <article
              key={entry.id}
              className="w-full rounded-[10px] bg-[#FFF6F4] border-2 border-dashed border-[#B0154F] px-[16px] py-[14px] flex flex-col gap-1.5 text-[#2A0A12]"
            >
              <p className="font-body font-normal text-[14px] leading-[1.35] text-[#2A0A12] m-0">
                {entry.text}
              </p>
              <p
                className={`font-body font-semibold text-[13px] leading-[1.2] m-0 flex items-center gap-1.5 ${
                  entry.category === 'milestone'
                    ? 'text-[#5A1020]'
                    : 'text-[#B0154F]'
                }`}
              >
                <StatusIcon category={entry.category} />
                <span>{entry.statusLabel}</span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
