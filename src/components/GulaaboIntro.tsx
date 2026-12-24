import { useState } from 'react';

interface GulaaboIntroProps {
  imageSrc: string;
}

export default function GulaaboIntro({ imageSrc }: GulaaboIntroProps) {
  const [replayCount, setReplayCount] = useState(0);
  const isReplay = replayCount > 0;

  const handleReplay = () => {
    setReplayCount((prev) => prev + 1);
  };

  return (
    <div className="pos-gulaabo pointer-events-none absolute z-20">
      <button
        type="button"
        onClick={handleReplay}
        aria-label="Meet Gulaabo"
        className="animate-gulaabo-enter pointer-events-auto relative block w-full bg-transparent p-0 border-0 cursor-pointer rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B31B]"
      >
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          draggable={false}
          className="block w-full h-auto"
        />
      </button>

      <div
        key={replayCount}
        className={`pos-gulaabo-cloud pointer-events-none absolute z-30 ${
          isReplay ? 'animate-cloud-float-replay' : 'animate-cloud-float-initial'
        }`}
      >
        <div
          className={`relative w-full h-full ${
            isReplay ? 'animate-cloud-pop-replay' : 'animate-cloud-pop-initial'
          }`}
        >
          <svg
            viewBox="0 0 164 106"
            className="block w-full h-full overflow-visible"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M84 4 C86 12, 88 18, 92 22 C104 16, 122 20, 126 34 C144 34, 158 46, 156 60 C160 72, 148 84, 132 82 C122 94, 102 98, 86 90 C70 100, 48 96, 40 84 C22 86, 8 74, 12 60 C6 44, 22 30, 38 32 C42 18, 60 14, 72 22 C76 16, 80 10, 84 4 Z"
              fill="#FFF6F4"
              stroke="#B0154F"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <div className="gulaabo-cloud-copy absolute inset-x-0 flex flex-col items-center justify-center text-center">
            <span className="gulaabo-cloud-hi font-body font-normal text-[#2A0A12] whitespace-nowrap">
              Hi, I&rsquo;m
            </span>
            <span className="gulaabo-cloud-name font-display font-bold text-[#B0154F] whitespace-nowrap">
              Gulaabo!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
