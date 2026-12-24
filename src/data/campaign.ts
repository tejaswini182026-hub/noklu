export interface Milestone {
  count: number;
  shortLabel: string;
  reward: string;
  statusReward: string;
  hitText: string;
}

export interface CampaignData {
  preOrderCount: number;
  currencySymbol: string;
  price: number;
}

export type MilestoneVisualState = 'completed' | 'next' | 'hit' | 'future';
export type CampaignPhase = 'start' | 'partway' | 'hit' | 'done';

export interface DerivedMilestoneState {
  phase: CampaignPhase;
  statusText: string;
  progressPercent: number;
  nextMilestone: Milestone | null;
  celebratingMilestone: Milestone | null;
  statuses: MilestoneVisualState[];
}

export const CAMPAIGN: CampaignData = {
  preOrderCount: 640,
  currencySymbol: '₹',
  price: 420,
};

export const MILESTONES: Milestone[] = [
  {
    count: 100,
    shortLabel: '100',
    reward: 'Sticker drop',
    statusReward: 'sticker drop',
    hitText: 'The sticker drop',
  },
  {
    count: 250,
    shortLabel: '250',
    reward: 'Crew playlist',
    statusReward: 'crew playlist',
    hitText: 'The crew playlist',
  },
  {
    count: 500,
    shortLabel: '500',
    reward: 'Flavour vote',
    statusReward: 'flavour vote',
    hitText: 'The flavour vote',
  },
  {
    count: 1000,
    shortLabel: '1K',
    reward: 'Auto gets art',
    statusReward: 'auto gets art',
    hitText: 'The auto gets art',
  },
  {
    count: 2500,
    shortLabel: '2.5K',
    reward: 'Street party',
    statusReward: 'street party',
    hitText: 'The street party',
  },
  {
    count: 5000,
    shortLabel: '5K',
    reward: 'Bonus city',
    statusReward: 'bonus city',
    hitText: 'The bonus city',
  },
];

const numberFormatter = new Intl.NumberFormat('en-US');

export const formatCount = (value: number): string =>
  numberFormatter.format(Math.max(0, Math.floor(value)));

export const getMilestoneMarkerPercent = (
  index: number,
  total: number = MILESTONES.length,
): number => ((index + 1) / total) * 100;

/**
 * Computes segment-by-segment track fill across evenly spaced milestone markers,
 * so uneven numeric gaps (e.g. 500 -> 1,000) interpolate visually within each segment.
 */
export const getProgressTrackPercent = (
  count: number,
  milestones: Milestone[] = MILESTONES,
): number => {
  if (milestones.length === 0 || count <= 0) return 0;

  const segmentWidth = 100 / milestones.length;
  let prevTarget = 0;

  for (let i = 0; i < milestones.length; i++) {
    const target = milestones[i].count;
    if (count <= target) {
      const span = target - prevTarget;
      const ratio = span > 0 ? (count - prevTarget) / span : 1;
      return i * segmentWidth + Math.min(1, Math.max(0, ratio)) * segmentWidth;
    }
    prevTarget = target;
  }

  return 100;
};

export const getCrossedMilestone = (
  previousCount: number,
  nextCount: number,
  milestones: Milestone[] = MILESTONES,
): Milestone | null => {
  if (nextCount <= previousCount) return null;
  let crossed: Milestone | null = null;
  for (const milestone of milestones) {
    if (previousCount < milestone.count && nextCount >= milestone.count) {
      crossed = milestone;
    }
  }
  return crossed;
};

export const deriveMilestoneState = (
  count: number,
  milestones: Milestone[] = MILESTONES,
  celebratingCount: number | null = null,
): DerivedMilestoneState => {
  const safeCount = Math.max(0, Math.floor(count));
  const progressPercent = getProgressTrackPercent(safeCount, milestones);
  const celebratingMilestone =
    celebratingCount !== null
      ? milestones.find((m) => m.count === celebratingCount) ?? null
      : null;

  const nextMilestone = milestones.find((m) => safeCount < m.count) ?? null;

  if (celebratingMilestone) {
    const statuses: MilestoneVisualState[] = milestones.map((m) => {
      if (m.count === celebratingMilestone.count) return 'hit';
      if (safeCount >= m.count) return 'completed';
      return 'future';
    });

    return {
      phase: 'hit',
      statusText: `${formatCount(celebratingMilestone.count)}! ${celebratingMilestone.hitText}`,
      progressPercent,
      nextMilestone,
      celebratingMilestone,
      statuses,
    };
  }

  if (safeCount === 0 && nextMilestone) {
    return {
      phase: 'start',
      statusText: '0 in. Be the first',
      progressPercent: 0,
      nextMilestone,
      celebratingMilestone: null,
      statuses: milestones.map((m) =>
        m.count === nextMilestone.count ? 'next' : 'future',
      ),
    };
  }

  if (!nextMilestone) {
    return {
      phase: 'done',
      statusText: `${formatCount(safeCount)} in. Every reward unlocked`,
      progressPercent: 100,
      nextMilestone: null,
      celebratingMilestone: null,
      statuses: milestones.map(() => 'completed'),
    };
  }

  const remaining = nextMilestone.count - safeCount;
  const statuses: MilestoneVisualState[] = milestones.map((m) => {
    if (safeCount >= m.count) return 'completed';
    if (m.count === nextMilestone.count) return 'next';
    return 'future';
  });

  return {
    phase: 'partway',
    statusText: `${formatCount(safeCount)} in. ${formatCount(remaining)} more: ${nextMilestone.statusReward}`,
    progressPercent,
    nextMilestone,
    celebratingMilestone: null,
    statuses,
  };
};

export const getPrimaryButtonLabel = (data: CampaignData = CAMPAIGN): string =>
  `Pre-order the box, ${data.currencySymbol}${data.price}`;
