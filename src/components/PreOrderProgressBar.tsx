import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  type DerivedMilestoneState,
  formatCount,
  getMilestoneMarkerPercent,
  MILESTONES,
} from '../data/campaign';

interface PreOrderProgressBarProps {
  count: number;
  state: DerivedMilestoneState;
  burstKey: number;
  showPetals: boolean;
}

interface PetalSpec {
  dx: number;
  dy: number;
  rot: number;
  delayMs: number;
  scale: number;
}

const MARIGOLD_PETALS: PetalSpec[] = [
  { dx: -44, dy: -22, rot: -110, delayMs: 0, scale: 1.0 },
  { dx: -30, dy: -34, rot: -65, delayMs: 30, scale: 0.9 },
  { dx: -16, dy: -40, rot: -35, delayMs: 60, scale: 1.05 },
  { dx: 0, dy: -44, rot: 15, delayMs: 15, scale: 1.1 },
  { dx: 16, dy: -38, rot: 45, delayMs: 45, scale: 0.95 },
  { dx: 32, dy: -30, rot: 85, delayMs: 20, scale: 1.0 },
  { dx: 46, dy: -18, rot: 125, delayMs: 55, scale: 0.85 },
  { dx: -36, dy: 8, rot: -140, delayMs: 70, scale: 0.9 },
  { dx: -18, dy: 18, rot: -80, delayMs: 90, scale: 1.0 },
  { dx: 4, dy: 22, rot: 25, delayMs: 80, scale: 0.95 },
  { dx: 24, dy: 18, rot: 95, delayMs: 65, scale: 1.0 },
  { dx: 40, dy: 8, rot: 150, delayMs: 85, scale: 0.85 },
  { dx: -8, dy: -18, rot: -55, delayMs: 110, scale: 0.8 },
  { dx: 12, dy: -14, rot: 70, delayMs: 100, scale: 0.8 },
];

export default function PreOrderProgressBar({
  count,
  state,
  burstKey,
  showPetals,
}: PreOrderProgressBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [animatedPercent, setAnimatedPercent] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return state.progressPercent;
    }
    return 0;
  });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let innerRafId = 0;
    const outerRafId = window.requestAnimationFrame(() => {
      innerRafId = window.requestAnimationFrame(() => {
        setAnimatedPercent(state.progressPercent);
      });
    });
    return () => {
      window.cancelAnimationFrame(outerRafId);
      if (innerRafId) {
        window.cancelAnimationFrame(innerRafId);
      }
    };
  }, [state.progressPercent]);

  const maxTarget = MILESTONES[MILESTONES.length - 1]?.count ?? 5000;
  const celebratingIndex = state.celebratingMilestone
    ? MILESTONES.findIndex((m) => m.count === state.celebratingMilestone?.count)
    : -1;
  const burstLeftPercent =
    celebratingIndex >= 0
      ? getMilestoneMarkerPercent(celebratingIndex, MILESTONES.length)
      : 50;

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const progressFillStyle = {
    transform: `translate3d(${animatedPercent - 100}%, 0, 0)`,
  } as CSSProperties;

  return (
    <div ref={containerRef} className="sticky top-0 z-50 w-full">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {state.statusText}
      </div>

      <header className="relative h-[72px] w-full bg-[#5A1020]">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="milestone-panel"
          className="w-full h-full px-4 py-[8px] flex flex-col justify-between text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F2B31B]"
        >
          <div className="w-full flex items-center justify-between gap-2">
            <span className="font-body font-semibold text-[13px] leading-[1.15] text-[#FFF6F4] tabular-nums truncate">
              {state.statusText}
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`w-4 h-4 shrink-0 text-[#FFF6F4] transition-transform duration-150 motion-reduce:transition-none ${
                isOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={2.5}
            />
          </div>

          <div className="w-full pr-[8px]">
            <div className="relative h-[16px] w-full flex items-center">
              <div
                className="relative h-[8px] w-full overflow-hidden rounded-full bg-[#FFF6F4]"
                role="progressbar"
                aria-label="Pre-order progress"
                aria-valuemin={0}
                aria-valuemax={maxTarget}
                aria-valuenow={count}
                aria-valuetext={state.statusText}
              >
                <div
                  className="progress-fill-bar h-full w-full rounded-full bg-[#F2B31B]"
                  style={progressFillStyle}
                />
              </div>

              {MILESTONES.map((milestone, index) => {
                const status = state.statuses[index];
                const leftPct = getMilestoneMarkerPercent(
                  index,
                  MILESTONES.length,
                );
                const isCompleted = status === 'completed';
                const isNext = status === 'next';
                const isHit = status === 'hit';

                return (
                  <span
                    key={milestone.count}
                    style={{ left: `${leftPct}%` } as CSSProperties}
                    aria-hidden="true"
                    className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center ${
                      isHit
                        ? 'w-[16px] h-[16px] bg-[#F2B31B] border-[1.5px] border-[#2A0A12] text-[#2A0A12]'
                        : isNext
                          ? 'w-[16px] h-[16px] bg-[#F2B31B] border-[1.5px] border-[#5A1020]'
                          : isCompleted
                            ? 'w-[13px] h-[13px] bg-[#B0154F] border border-[#FFF6F4] text-[#FFF6F4]'
                            : 'w-[12px] h-[12px] bg-[#5A1020] border-[1.5px] border-[#FFF6F4]'
                    }`}
                  >
                    {(isCompleted || isHit) && (
                      <Check className="w-[9px] h-[9px]" strokeWidth={3.5} />
                    )}
                  </span>
                );
              })}

              {showPetals && celebratingIndex >= 0 && (
                <div
                  key={burstKey}
                  aria-hidden="true"
                  style={{ left: `${burstLeftPercent}%` } as CSSProperties}
                  className="pointer-events-none absolute top-1/2 z-20"
                >
                  {MARIGOLD_PETALS.map((petal, idx) => (
                    <span
                      key={idx}
                      style={
                        {
                          '--petal-dx': `${petal.dx}px`,
                          '--petal-dy': `${petal.dy}px`,
                          '--petal-rot': `${petal.rot}deg`,
                          '--petal-scale': `${petal.scale}`,
                          animationDelay: `${petal.delayMs}ms`,
                        } as CSSProperties
                      }
                      className="marigold-petal"
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="relative h-[12px] w-full mt-[2px]">
              {MILESTONES.map((milestone, index) => {
                const status = state.statuses[index];
                const leftPct = getMilestoneMarkerPercent(
                  index,
                  MILESTONES.length,
                );
                const isHighlighted = status === 'next' || status === 'hit';

                return (
                  <span
                    key={milestone.count}
                    style={{ left: `${leftPct}%` } as CSSProperties}
                    className={`absolute top-0 -translate-x-1/2 font-body text-[10px] leading-none tabular-nums whitespace-nowrap ${
                      isHighlighted
                        ? 'font-semibold text-[#F2B31B]'
                        : 'font-normal text-[#FFF6F4]'
                    }`}
                  >
                    {milestone.shortLabel}
                  </span>
                );
              })}
            </div>
          </div>
        </button>
      </header>

      {isOpen && (
        <div
          id="milestone-panel"
          role="region"
          aria-label="Pre-order milestones"
          className="absolute top-full inset-x-0 z-50 bg-[#5A1020] border-b-[4px] border-dashed border-[#F2B31B] px-4 pt-2 pb-4"
        >
          <div className="rounded-[8px] border border-dashed border-[#B0154F] p-2.5">
            <div className="grid grid-cols-3 gap-2">
              {MILESTONES.map((milestone, index) => {
                const status = state.statuses[index];
                const isCompleted = status === 'completed';
                const isNext = status === 'next';
                const isHit = status === 'hit';

                const cardClasses = isCompleted
                  ? 'bg-[#B0154F] text-[#FFF6F4]'
                  : isNext || isHit
                    ? 'bg-[#F2B31B] text-[#2A0A12]'
                    : 'bg-[#FFF6F4] text-[#2A0A12]';

                return (
                  <div
                    key={milestone.count}
                    className={`rounded-[8px] px-1.5 py-2.5 flex flex-col items-center justify-center text-center gap-0.5 ${cardClasses}`}
                  >
                    <div className="font-display font-bold text-[19px] leading-none tabular-nums flex items-center justify-center gap-1">
                      {(isCompleted || isHit) && (
                        <Check
                          aria-hidden="true"
                          className="w-3.5 h-3.5 shrink-0"
                          strokeWidth={3.5}
                        />
                      )}
                      <span>{formatCount(milestone.count)}</span>
                    </div>
                    <div className="font-body font-semibold text-[11px] leading-[1.15]">
                      {milestone.reward}
                    </div>
                    <span className="sr-only">
                      {isCompleted
                        ? 'Completed'
                        : isHit
                          ? 'Milestone reached'
                          : isNext
                            ? 'Next milestone'
                            : 'Upcoming milestone'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
