import { useEffect, useRef, useState } from 'react';
import {
  CURRENT_CITY,
  getInterpolatedPoint,
  getStopStatus,
  getStopStatusLabel,
  PROJECTED_STOPS,
  REFERENCE_MAP_IMAGE,
  ROUTE_STOPS,
} from '../data/route';

interface RouteMapSectionProps {
  gulaaboSrc: string;
  demoEnabled: boolean;
}

const DRIVE_DURATION_MS = 2000;
const CARD_FLIP_MS = 520;
const DEFAULT_JAIPUR_INDEX = 4; // Stop 5: Jaipur

function checkReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function RouteMapSection({
  gulaaboSrc: _gulaaboSrc,
  demoEnabled,
}: RouteMapSectionProps) {
  const initialIndex = Math.max(
    0,
    Math.min(ROUTE_STOPS.length - 1, CURRENT_CITY - 1),
  );

  const [targetIndex, setTargetIndex] = useState<number>(initialIndex);
  const [visualIndex, setVisualIndex] = useState<number>(initialIndex);
  const [cardIndex, setCardIndex] = useState<number>(initialIndex);
  const [isCardFlipping, setIsCardFlipping] = useState<boolean>(false);
  const [isDriving, setIsDriving] = useState<boolean>(false);

  const visualIndexRef = useRef<number>(initialIndex);
  const driveRafRef = useRef<number | null>(null);
  const flipMidTimerRef = useRef<number | null>(null);
  const flipEndTimerRef = useRef<number | null>(null);

  useEffect(() => {
    visualIndexRef.current = visualIndex;
  }, [visualIndex]);

  useEffect(() => {
    return () => {
      if (driveRafRef.current !== null) {
        window.cancelAnimationFrame(driveRafRef.current);
      }
      if (flipMidTimerRef.current !== null) {
        window.clearTimeout(flipMidTimerRef.current);
      }
      if (flipEndTimerRef.current !== null) {
        window.clearTimeout(flipEndTimerRef.current);
      }
    };
  }, []);

  const moveToCityIndex = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(ROUTE_STOPS.length - 1, nextIndex));
    if (clamped === targetIndex) return;

    if (driveRafRef.current !== null) {
      window.cancelAnimationFrame(driveRafRef.current);
      driveRafRef.current = null;
    }
    if (flipMidTimerRef.current !== null) {
      window.clearTimeout(flipMidTimerRef.current);
      flipMidTimerRef.current = null;
    }
    if (flipEndTimerRef.current !== null) {
      window.clearTimeout(flipEndTimerRef.current);
      flipEndTimerRef.current = null;
    }

    setTargetIndex(clamped);

    if (checkReducedMotion()) {
      visualIndexRef.current = clamped;
      setVisualIndex(clamped);
      setCardIndex(clamped);
      setIsCardFlipping(false);
      setIsDriving(false);
      return;
    }

    const startIndex = visualIndexRef.current;
    const startTime = performance.now();
    setIsDriving(true);
    setIsCardFlipping(false);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DRIVE_DURATION_MS);
      const eased = easeInOutCubic(t);
      const currentPos = startIndex + (clamped - startIndex) * eased;

      visualIndexRef.current = currentPos;
      setVisualIndex(currentPos);

      if (t < 1) {
        driveRafRef.current = window.requestAnimationFrame(step);
      } else {
        driveRafRef.current = null;
        setIsDriving(false);
        setIsCardFlipping(true);

        flipMidTimerRef.current = window.setTimeout(() => {
          setCardIndex(clamped);
          flipMidTimerRef.current = null;
        }, CARD_FLIP_MS / 2);

        flipEndTimerRef.current = window.setTimeout(() => {
          setIsCardFlipping(false);
          flipEndTimerRef.current = null;
        }, CARD_FLIP_MS);
      }
    };

    driveRafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    const nextIdx = Math.max(0, Math.min(ROUTE_STOPS.length - 1, CURRENT_CITY - 1));
    setTargetIndex(nextIdx);
    setVisualIndex(nextIdx);
    setCardIndex(nextIdx);
  }, []);

  const movingDotPos = getInterpolatedPoint(PROJECTED_STOPS, visualIndex);
  const nextStopIndex = targetIndex < ROUTE_STOPS.length - 1 ? targetIndex + 1 : null;
  const nextStopPoint =
    nextStopIndex !== null ? PROJECTED_STOPS[nextStopIndex] : null;
  const isAtDefaultJaipur = !isDriving && targetIndex === DEFAULT_JAIPUR_INDEX;

  const isJourneyComplete = cardIndex >= ROUTE_STOPS.length - 1;
  const nextCityStop = isJourneyComplete ? null : ROUTE_STOPS[cardIndex + 1];

  const liveAnnouncement =
    targetIndex >= ROUTE_STOPS.length - 1
      ? `Gulaabo arrived at ${ROUTE_STOPS[targetIndex].name}. Journey complete.`
      : `Gulaabo is at ${ROUTE_STOPS[targetIndex].name}. Next city: ${ROUTE_STOPS[targetIndex + 1].name}.`;

  return (
    <section
      id="route"
      aria-labelledby="route-section-heading"
      className="route-section-bg scroll-mt-[72px] w-full px-4 py-6"
    >
      <h2 id="route-section-heading" className="sr-only">
        Live route map from Jammu to Kanyakumari
      </h2>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Preserved illustrated pink India travel map with Gulaabo parked beside Jaipur (Stop 5) */}
      <div className="relative w-full rounded-[12px] overflow-hidden bg-[#FCE3E8]">
        <img
          src={REFERENCE_MAP_IMAGE}
          alt="Illustrated pink India travel map showing 16 stops from Jammu to Kanyakumari, with Gulaabo parked beside the yellow Jaipur marker at stop 5"
          referrerPolicy="no-referrer"
          draggable={false}
          className="block w-full h-auto"
        />

        {/* Subtle aligned SVG overlay for dynamic Next city pulse and demo route movement */}
        <svg
          viewBox="0 0 100 102.42"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          {nextStopPoint && !isDriving && (
            <g transform={`translate(${nextStopPoint.x} ${(nextStopPoint.y * 1.0242).toFixed(2)})`}>
              <circle
                cx="0"
                cy="0"
                r="2.4"
                fill="none"
                stroke="#B0154F"
                strokeWidth="0.6"
                className="route-next-pulse"
              />
            </g>
          )}

          {!isAtDefaultJaipur && (
            <g transform={`translate(${movingDotPos.x} ${(movingDotPos.y * 1.0242).toFixed(2)})`}>
              <circle
                cx="0"
                cy="0"
                r="1.9"
                fill="#F2B31B"
                stroke="#5A1020"
                strokeWidth="0.5"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Next City Card below the map */}
      <div className="route-card-perspective mt-3">
        <div
          className={`route-next-card rounded-[12px] bg-[#FFF6F4] border-2 border-[#B0154F] px-4 py-3.5 text-[#2A0A12] ${
            isCardFlipping ? 'animate-route-card-flip' : ''
          }`}
        >
          {isJourneyComplete ? (
            <p className="font-display font-bold text-[28px] leading-none text-[#B0154F] m-0">
              Journey complete
            </p>
          ) : (
            <div className="flex flex-col gap-0.5">
              <span className="font-body font-semibold text-[12px] leading-tight text-[#B0154F]">
                Next city
              </span>
              <h3 className="font-display font-bold text-[28px] leading-[1.0] text-[#2A0A12] m-0">
                {nextCityStop?.name}
              </h3>
              <p className="font-body font-semibold text-[13px] leading-[1.25] text-[#5A1020] m-0 mt-0.5">
                {nextCityStop?.date}
              </p>
              <p className="font-body font-normal text-[14px] leading-[1.3] text-[#2A0A12] m-0">
                {nextCityStop?.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Demo route controls (?demo=1 only) */}
      {demoEnabled && (
        <div
          role="group"
          aria-label="Demo route controls"
          className="mt-3 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => moveToCityIndex(targetIndex - 1)}
            disabled={targetIndex <= 0}
            className="flex-1 min-h-[44px] rounded-[6px] border border-[#FFF6F4] bg-[#5A1020] text-[#FFF6F4] font-display font-bold text-[16px] leading-none disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B]"
          >
            Previous city
          </button>
          <button
            type="button"
            onClick={() => moveToCityIndex(targetIndex + 1)}
            disabled={targetIndex >= ROUTE_STOPS.length - 1}
            className="flex-1 min-h-[44px] rounded-[6px] bg-[#F2B31B] text-[#2A0A12] font-display font-bold text-[16px] leading-none disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF6F4]"
          >
            Next city
          </button>
        </div>
      )}

      {/* Screen reader list of all stops and their status */}
      <ol className="sr-only" aria-label="Route stops and status">
        {ROUTE_STOPS.map((stop, index) => {
          const status = getStopStatus(index, targetIndex);
          return (
            <li key={stop.id}>
              {stop.id}. {stop.name}: {getStopStatusLabel(status)}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
