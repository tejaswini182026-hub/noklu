import { useCallback, useEffect, useRef, useState } from 'react';
import CrewSection from './components/CrewSection';
import DareSection from './components/DareSection';
import GulaaboIntro from './components/GulaaboIntro';
import PreOrderProgressBar from './components/PreOrderProgressBar';
import ProductSection from './components/ProductSection';
import RouteMapSection from './components/RouteMapSection';
import {
  CAMPAIGN,
  deriveMilestoneState,
  getCrossedMilestone,
  getPrimaryButtonLabel,
} from './data/campaign';

const ASSETS = {
  truckCar: '/assets/aistudio/truck-car_d4633851.png',
  handPouch: '/assets/aistudio/hand-pouch_904b03b7.png',
  gulaabo: '/assets/aistudio/gulaabo_576049e8.png',
  teacupMedallion: '/assets/aistudio/teacup-medallion_2d3b6b68.png',
} as const;

const DEMO_PRESETS = [0, 640, 999, 5000] as const;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isDemoMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('demo') === '1';
}

function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

export default function App() {
  const [count, setCount] = useState<number>(CAMPAIGN.preOrderCount);
  const [celebratingCount, setCelebratingCount] = useState<number | null>(null);
  const [burstKey, setBurstKey] = useState<number>(0);
  const [showPetals, setShowPetals] = useState<boolean>(false);
  const [demoEnabled] = useState<boolean>(() => isDemoMode());

  const countRef = useRef<number>(CAMPAIGN.preOrderCount);
  const celebrationTimerRef = useRef<number | null>(null);

  const clearCelebration = useCallback(() => {
    if (celebrationTimerRef.current !== null) {
      window.clearTimeout(celebrationTimerRef.current);
      celebrationTimerRef.current = null;
    }
    setCelebratingCount(null);
    setShowPetals(false);
  }, []);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    return () => {
      if (celebrationTimerRef.current !== null) {
        window.clearTimeout(celebrationTimerRef.current);
      }
    };
  }, []);

  const handleSetCount = useCallback(
    (nextCount: number) => {
      const clamped = Math.max(0, Math.floor(nextCount));
      clearCelebration();
      countRef.current = clamped;
      setCount(clamped);
    },
    [clearCelebration],
  );

  const handleIncrement = useCallback(() => {
    const prevCount = countRef.current;
    const nextCount = prevCount + 1;
    countRef.current = nextCount;
    setCount(nextCount);

    const crossed = getCrossedMilestone(prevCount, nextCount);
    if (crossed && !prefersReducedMotion()) {
      if (celebrationTimerRef.current !== null) {
        window.clearTimeout(celebrationTimerRef.current);
      }
      setCelebratingCount(crossed.count);
      setShowPetals(true);
      setBurstKey((k) => k + 1);

      celebrationTimerRef.current = window.setTimeout(() => {
        setCelebratingCount(null);
        setShowPetals(false);
        celebrationTimerRef.current = null;
      }, 1700);
    } else {
      clearCelebration();
    }
  }, [clearCelebration]);

  const milestoneState = deriveMilestoneState(count, undefined, celebratingCount);
  const primaryButtonLabel = getPrimaryButtonLabel(CAMPAIGN);

  return (
    <div className="min-h-screen w-full bg-[#5A1020] flex flex-col items-center overflow-x-clip">
      <div className="w-full max-w-[430px] bg-[#5A1020] overflow-x-clip">
        <PreOrderProgressBar
          count={count}
          state={milestoneState}
          burstKey={burstKey}
          showPetals={showPetals}
        />

        <main>
          <section className="hero-stage stage-height relative w-full overflow-hidden select-none">
            <img
              src={ASSETS.truckCar}
              alt="Decorative pink and marigold Indian truck art car"
              referrerPolicy="no-referrer"
              draggable={false}
              className="pos-truck-car pointer-events-none absolute z-10 h-auto block"
            />

            <img
              src={ASSETS.teacupMedallion}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              draggable={false}
              className="pos-teacup-left pointer-events-none absolute z-10 h-auto block"
            />

            <img
              src={ASSETS.teacupMedallion}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              draggable={false}
              className="pos-teacup-right pointer-events-none absolute z-10 h-auto block"
            />

            <h1 className="pos-hero-heading font-display font-bold text-[#FFF6F4] text-center absolute inset-x-0 z-20 m-0 whitespace-nowrap tracking-[0.005em]">
              Bharat Yatra
            </h1>

            <GulaaboIntro imageSrc={ASSETS.gulaabo} />

            <img
              src={ASSETS.handPouch}
              alt="Henna hand holding a NoKlu Cheeky Lychee vitamin jelly pouch"
              referrerPolicy="no-referrer"
              draggable={false}
              className="pos-hand-pouch pointer-events-none absolute z-30 h-auto block"
            />
          </section>

          <section className="relative z-40 w-full min-h-[242px] bg-[#5A1020] border-t-[4px] border-dashed border-[#F2B31B] p-[20px] flex flex-col gap-[12px]">
            <h2 className="font-display font-bold text-[28px] leading-[1.0] text-[#FFF6F4] m-0">
              One pink auto, Kashmir to Kanyakumari
            </h2>
            <p className="font-body font-normal text-[14px] leading-[1.2] text-[#FFF6F4] m-0">
              Pre-order jelly, follow Gulaabo and push the trip forward.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('products')}
              className="w-full h-[48px] rounded-[6px] bg-[#F2B31B] text-[#2A0A12] font-display font-bold text-[19px] leading-none flex items-center justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF6F4]"
            >
              {primaryButtonLabel}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('route')}
              className="w-full h-[44px] rounded-[6px] bg-transparent border border-[#FFF6F4] text-[#FFF6F4] font-display font-bold text-[19px] leading-none flex items-center justify-center whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B]"
            >
              Follow the route
            </button>
          </section>

          {demoEnabled && (
            <div
              role="group"
              aria-label="Demo count switcher"
              className="w-full px-4 py-3 bg-[#2A0A12] flex items-center justify-center gap-2"
            >
              {DEMO_PRESETS.slice(0, 3).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleSetCount(preset)}
                  className={`min-h-[36px] px-3 rounded-[6px] font-display font-bold text-[15px] leading-none tabular-nums whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B] ${
                    count === preset && celebratingCount === null
                      ? 'bg-[#F2B31B] text-[#2A0A12]'
                      : 'bg-transparent border border-[#FFF6F4]/50 text-[#FFF6F4]'
                  }`}
                >
                  {preset}
                </button>
              ))}
              <button
                type="button"
                onClick={handleIncrement}
                className="min-h-[36px] px-3 rounded-[6px] bg-[#B0154F] text-[#FFF6F4] font-display font-bold text-[15px] leading-none tabular-nums whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B]"
              >
                +1
              </button>
              <button
                type="button"
                onClick={() => handleSetCount(5000)}
                className={`min-h-[36px] px-3 rounded-[6px] font-display font-bold text-[15px] leading-none tabular-nums whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B] ${
                  count >= 5000 && celebratingCount === null
                    ? 'bg-[#F2B31B] text-[#2A0A12]'
                    : 'bg-transparent border border-[#FFF6F4]/50 text-[#FFF6F4]'
                }`}
              >
                5000
              </button>
            </div>
          )}

          <ProductSection />
          <RouteMapSection gulaaboSrc={ASSETS.gulaabo} demoEnabled={demoEnabled} />
          <DareSection
            demoEnabled={demoEnabled}
            onScrollToProducts={() => scrollToSection('products')}
          />
        </main>
      </div>
      <CrewSection />
    </div>
  );
}
