export type DareFlowState = 'locked' | 'verify' | 'write' | 'sent' | 'picked';

export type DareReviewStatus = 'pending' | 'approved' | 'rejected';

export type DareWallCategory = 'approved' | 'event' | 'milestone';

export interface DareWallEntry {
  id: string;
  text: string;
  statusLabel: string;
  reviewStatus: DareReviewStatus;
  category: DareWallCategory;
  /** Optional linked route stop id (1-16) when category === 'event' */
  cityId?: number;
  /** Optional linked milestone count when category === 'milestone' */
  milestoneCount?: number;
}

export interface VerifiedOrder {
  orderNumber: string;
  eligible: boolean;
  existingDareStatus?: DareReviewStatus | 'picked';
  existingDareText?: string;
}

export interface VerifyOrderResult {
  ok: boolean;
  reason?: 'invalid_format' | 'mismatch' | 'ineligible' | 'unavailable';
  message?: string;
  order?: VerifiedOrder;
}

export interface SubmitDarePayload {
  orderNumber: string;
  dareText: string;
}

export interface SubmitDareResult {
  ok: boolean;
  reason?: 'empty' | 'too_long' | 'duplicate' | 'unavailable';
  message?: string;
  submissionId?: string;
  status?: 'pending';
}

export const DARE_MAX_LENGTH = 80;
export const ORDER_NUMBER_PATTERN = /^NK-\d{4,}$/i;
export const PHONE_PATTERN = /^\d{10}$/;

/**
 * Data-driven Dare Wall entries. Only entries with reviewStatus === 'approved'
 * are displayed publicly.
 */
export const APPROVED_DARE_WALL: DareWallEntry[] = [
  {
    id: 'dare-marine-drive',
    text: 'Hand out pouches at Marine Drive at sunrise',
    statusLabel: 'Now an event in Mumbai',
    reviewStatus: 'approved',
    category: 'event',
    cityId: 9,
  },
  {
    id: 'dare-truck-artist',
    text: 'Get a truck artist to paint the back of the auto',
    statusLabel: 'Now a milestone',
    reviewStatus: 'approved',
    category: 'milestone',
    milestoneCount: 1000,
  },
  {
    id: 'dare-name-auto',
    text: 'Name the auto after the 1,000th buyer',
    statusLabel: 'Approved',
    reviewStatus: 'approved',
    category: 'approved',
  },
];

export function getPublicDareWallEntries(
  entries: DareWallEntry[] = APPROVED_DARE_WALL,
): DareWallEntry[] {
  return entries.filter((entry) => entry.reviewStatus === 'approved');
}

/**
 * Development-only mock order record, active strictly when ?demo=1 is in the URL.
 * Never used in production mode.
 */
export const DEMO_ELIGIBLE_ORDER = {
  orderNumber: 'NK-1042',
  phone: '9876543210',
} as const;

const DEMO_SUBMITTED_ORDERS = new Set<string>();

/**
 * Integration point: Order verification.
 * Replace the unavailable branch with a real server-side call (e.g. POST /api/dares/verify-order)
 * that checks orderNumber + phone belong to the same eligible purchase.
 */
export async function verifyOrderForDare(
  rawOrderNumber: string,
  rawPhone: string,
  options: { demoMode: boolean },
): Promise<VerifyOrderResult> {
  const orderNumber = rawOrderNumber.trim().toUpperCase();
  const phone = rawPhone.replace(/\D/g, '');

  if (!ORDER_NUMBER_PATTERN.test(orderNumber)) {
    return {
      ok: false,
      reason: 'invalid_format',
      message: 'Enter a valid order number (for example, NK-0000).',
    };
  }

  if (!PHONE_PATTERN.test(phone)) {
    return {
      ok: false,
      reason: 'invalid_format',
      message: 'Enter a valid 10-digit phone number.',
    };
  }

  if (!options.demoMode) {
    return {
      ok: false,
      reason: 'unavailable',
      message:
        'Order verification is not connected yet. Connect your order API to unlock dare submission.',
    };
  }

  // Simulated network delay for dev-only ?demo=1 testing
  await new Promise((resolve) => window.setTimeout(resolve, 350));

  if (orderNumber !== DEMO_ELIGIBLE_ORDER.orderNumber) {
    return {
      ok: false,
      reason: 'mismatch',
      message: 'We could not find an eligible pre-order with that order number.',
    };
  }

  if (phone !== DEMO_ELIGIBLE_ORDER.phone) {
    return {
      ok: false,
      reason: 'mismatch',
      message: 'Order number and phone number do not match.',
    };
  }

  return {
    ok: true,
    order: {
      orderNumber,
      eligible: true,
      existingDareStatus: DEMO_SUBMITTED_ORDERS.has(orderNumber)
        ? 'pending'
        : undefined,
    },
  };
}

/**
 * Integration point: Dare submission.
 * Replace the unavailable branch with a real server-side call (e.g. POST /api/dares)
 * associated with the verified order session.
 */
export async function submitDare(
  payload: SubmitDarePayload,
  options: { demoMode: boolean },
): Promise<SubmitDareResult> {
  const trimmed = payload.dareText.trim();
  const normalizedOrder = payload.orderNumber.trim().toUpperCase();

  if (!trimmed) {
    return {
      ok: false,
      reason: 'empty',
      message: 'Write your dare before sending.',
    };
  }

  if (trimmed.length > DARE_MAX_LENGTH) {
    return {
      ok: false,
      reason: 'too_long',
      message: `Keep your dare within ${DARE_MAX_LENGTH} characters.`,
    };
  }

  if (!options.demoMode) {
    return {
      ok: false,
      reason: 'unavailable',
      message:
        'Dare submission is not connected yet. Connect your backend API to submit dares.',
    };
  }

  await new Promise((resolve) => window.setTimeout(resolve, 400));

  if (DEMO_SUBMITTED_ORDERS.has(normalizedOrder)) {
    return {
      ok: false,
      reason: 'duplicate',
      message: 'A dare has already been sent for this order.',
    };
  }

  DEMO_SUBMITTED_ORDERS.add(normalizedOrder);

  return {
    ok: true,
    submissionId: `demo-${Date.now()}`,
    status: 'pending',
  };
}
