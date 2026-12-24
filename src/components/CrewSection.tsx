import { CREW_MEMBERS, type CrewDoodleType, type CrewMember } from '../data/crew';

function StarDoodle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M14 1 L17.2 9.8 L26 11 L19.2 16.8 L21.2 26 L14 21 L6.8 26 L8.8 16.8 L2 11 L10.8 9.8 Z"
        fill="#F2B31B"
        stroke="#5A1020"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlowerDoodle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <circle cx="16" cy="7.5" r="5" fill="#B0154F" />
      <circle cx="24" cy="13.5" r="5" fill="#B0154F" />
      <circle cx="21" cy="23" r="5" fill="#B0154F" />
      <circle cx="11" cy="23" r="5" fill="#B0154F" />
      <circle cx="8" cy="13.5" r="5" fill="#B0154F" />
      <circle cx="16" cy="16" r="4.2" fill="#F2B31B" />
    </svg>
  );
}

function AccentDoodle({ type }: { type: CrewDoodleType }) {
  if (type === 'crown') {
    return (
      <svg
        viewBox="0 0 44 30"
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 -right-2 w-[42px] h-[28px] rotate-[14deg]"
      >
        <path
          d="M4 25 L2 8 L13 16 L22 4 L31 16 L42 8 L40 25 Z"
          fill="#F2B31B"
          stroke="#5A1020"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="4" r="2.2" fill="#B0154F" />
      </svg>
    );
  }

  if (type === 'bolt') {
    return (
      <svg
        viewBox="0 0 34 40"
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 -right-2 w-[30px] h-[36px] rotate-[12deg]"
      >
        <path
          d="M21 2 L5 22 H16 L13 38 L29 18 H18 Z"
          fill="#F2B31B"
          stroke="#5A1020"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === 'plane') {
    return (
      <svg
        viewBox="0 0 44 34"
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 -right-2.5 w-[40px] h-[30px] -rotate-[8deg]"
      >
        <path
          d="M2 18 L41 4 L29 31 L20 21 Z"
          fill="#FFF6F4"
          stroke="#5A1020"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M41 4 L18 20 L20 28 L25 22"
          fill="#F2B31B"
          stroke="#5A1020"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 44 32"
      aria-hidden="true"
      className="pointer-events-none absolute -top-3.5 -right-2 w-[40px] h-[30px] rotate-[10deg]"
    >
      <path
        d="M22 28 C14 26 6 20 5 11 C12 10 18 14 22 20 C26 14 32 10 39 11 C38 20 30 26 22 28 Z"
        fill="#E589A6"
        stroke="#5A1020"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M22 27 C16 19 16 9 22 3 C28 9 28 19 22 27 Z"
        fill="#B0154F"
        stroke="#5A1020"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getThemeClasses(theme: CrewMember['theme']) {
  switch (theme) {
    case 'blush-burgundy':
      return {
        card: 'bg-[#FBE3E8] border-[#5A1020]',
        photoFrame: 'bg-[#FFF6F4] border-[#5A1020]/30',
        name: 'text-[#5A1020]',
        role: 'text-[#B0154F]',
        tape: 'bg-[#F2B31B]',
      };
    case 'cream-marigold':
      return {
        card: 'bg-[#FFF6F4] border-[#F2B31B]',
        photoFrame: 'bg-[#FBE3E8] border-[#B0154F]/30',
        name: 'text-[#5A1020]',
        role: 'text-[#B0154F]',
        tape: 'bg-[#B0154F]',
      };
    case 'blush-magenta':
      return {
        card: 'bg-[#FBE3E8] border-[#B0154F]',
        photoFrame: 'bg-[#FFF6F4] border-[#B0154F]/30',
        name: 'text-[#5A1020]',
        role: 'text-[#5A1020]',
        tape: 'bg-[#F2B31B]',
      };
    case 'cream-magenta':
    default:
      return {
        card: 'bg-[#FFF6F4] border-[#B0154F]',
        photoFrame: 'bg-[#FBE3E8] border-[#5A1020]/25',
        name: 'text-[#5A1020]',
        role: 'text-[#B0154F]',
        tape: 'bg-[#F2B31B]',
      };
  }
}

interface CrewCardProps {
  member: CrewMember;
}

function CrewCard({ member }: CrewCardProps) {
  const styles = getThemeClasses(member.theme);

  return (
    <article
      className={`crew-card relative rounded-[12px] border-2 border-dashed p-4 flex flex-col gap-3 text-[#2A0A12] ${styles.card} ${member.tiltClass}`}
    >
      {/* Decorative sticker tape at top-left */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-2 left-5 w-11 h-3.5 rounded-[2px] -rotate-[6deg] ${styles.tape}`}
      />

      {/* Character-specific hand-drawn SVG doodle */}
      <AccentDoodle type={member.accentDoodle} />

      {/* Prominent photo frame (uses real supplied photo when set) */}
      <div
        className={`relative w-full aspect-[4/4.2] rounded-[8px] border border-dashed overflow-hidden flex items-center justify-center ${styles.photoFrame}`}
      >
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.photoAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top block"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-3 gap-1">
            <span
              aria-hidden="true"
              className="font-display font-bold text-[52px] leading-none text-[#5A1020]/30 select-none"
            >
              {member.initials}
            </span>
            <span className="font-body font-semibold text-[12px] leading-tight text-[#5A1020]/70">
              Photo to be added
            </span>
          </div>
        )}
      </div>

      {/* Name, Role, and editable funny description slot */}
      <div className="flex flex-col gap-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h3
            className={`font-display font-bold text-[28px] leading-[1.0] tracking-[0.01em] m-0 ${styles.name}`}
          >
            {member.name}
          </h3>
          <StarDoodle className="w-[18px] h-[18px] shrink-0" />
        </div>

        <p
          className={`font-body font-semibold text-[13.5px] leading-[1.2] m-0 ${styles.role}`}
        >
          {member.role}
        </p>

        <p className="font-body font-normal text-[13.5px] leading-[1.35] text-[#2A0A12] m-0 mt-1">
          {member.bio}
        </p>
      </div>

      {/* Corner doodle */}
      <FlowerDoodle className="absolute -bottom-2.5 -left-2.5 w-[24px] h-[24px]" />
    </article>
  );
}

interface CrewSectionProps {
  members?: CrewMember[];
}

export default function CrewSection({ members = CREW_MEMBERS }: CrewSectionProps) {
  return (
    <section
      id="crew"
      aria-labelledby="crew-section-heading"
      className="crew-section-bg scroll-mt-[72px] w-full px-5 py-10 flex justify-center"
    >
      <div className="w-full max-w-[430px] md:max-w-[720px] lg:max-w-[980px]">
        <header className="relative text-center mb-8 px-2">
          <div className="inline-flex items-center justify-center gap-3">
            <FlowerDoodle className="w-[26px] h-[26px] shrink-0" />
            <h2
              id="crew-section-heading"
              className="font-display font-bold text-[40px] md:text-[48px] leading-[0.98] text-[#FFF6F4] m-0"
            >
              Meet the crew
            </h2>
            <StarDoodle className="w-[24px] h-[24px] shrink-0" />
          </div>
          <p className="font-body italic text-[15px] leading-[1.35] text-[#FBE3E8] m-0 mt-2 max-w-[360px] mx-auto">
            Meet the people responsible for this beautiful chaos.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 items-stretch">
          {members.map((member) => (
            <CrewCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
