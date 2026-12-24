export interface RouteStop {
  id: number;
  name: string;
  lat: number;
  lng: number;
  date: string;
  description: string;
  labelSide: 'left' | 'right';
  labelDx: number;
  labelDy: number;
}

export type StopStatus = 'visited' | 'current' | 'next' | 'upcoming';

/**
 * Single source of truth for Gulaabo's position on the route (1-based stop id: 1 = Jammu ... 16 = Kanyakumari).
 * Change this value to move Gulaabo.
 */
export const CURRENT_CITY = 5;

/**
 * Placeholder for the official Survey of India boundary path.
 * Leave null until the official boundary file is attached.
 */
export const INDIA_BOUNDARY_SVG_PATH: string | null = null;

export const ROUTE_STOPS: RouteStop[] = [
  {
    id: 1,
    name: 'Jammu',
    lat: 32.73,
    lng: 74.86,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -9,
    labelDy: 1,
  },
  {
    id: 2,
    name: 'Dharamshala',
    lat: 32.22,
    lng: 76.32,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'right',
    labelDx: 10,
    labelDy: 3,
  },
  {
    id: 3,
    name: 'Amritsar',
    lat: 31.63,
    lng: 74.87,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -9,
    labelDy: 6,
  },
  {
    id: 4,
    name: 'Delhi',
    lat: 28.61,
    lng: 77.21,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'right',
    labelDx: 10,
    labelDy: 3,
  },
  {
    id: 5,
    name: 'Jaipur',
    lat: 26.91,
    lng: 75.79,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -11,
    labelDy: 3,
  },
  {
    id: 6,
    name: 'Kota',
    lat: 25.21,
    lng: 75.86,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'right',
    labelDx: 12,
    labelDy: 3,
  },
  {
    id: 7,
    name: 'Ahmedabad',
    lat: 23.02,
    lng: 72.57,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -10,
    labelDy: -2,
  },
  {
    id: 8,
    name: 'Vadodara',
    lat: 22.31,
    lng: 73.18,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'right',
    labelDx: 10,
    labelDy: 7,
  },
  {
    id: 9,
    name: 'Mumbai',
    lat: 19.08,
    lng: 72.88,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -10,
    labelDy: 2,
  },
  {
    id: 10,
    name: 'Pune',
    lat: 18.52,
    lng: 73.86,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'right',
    labelDx: 10,
    labelDy: 7,
  },
  {
    id: 11,
    name: 'Goa',
    lat: 15.5,
    lng: 73.83,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -10,
    labelDy: 3,
  },
  {
    id: 12,
    name: 'Bangalore',
    lat: 12.97,
    lng: 77.59,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -10,
    labelDy: 4,
  },
  {
    id: 13,
    name: 'Pondicherry',
    lat: 11.94,
    lng: 79.81,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'right',
    labelDx: 10,
    labelDy: 4,
  },
  {
    id: 14,
    name: 'Kochi',
    lat: 9.93,
    lng: 76.27,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -10,
    labelDy: 2,
  },
  {
    id: 15,
    name: 'Thiruvananthapuram',
    lat: 8.52,
    lng: 76.94,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'left',
    labelDx: -10,
    labelDy: 6,
  },
  {
    id: 16,
    name: 'Kanyakumari',
    lat: 8.09,
    lng: 77.54,
    date: '[Date]',
    description: '[What happens here]',
    labelSide: 'right',
    labelDx: 10,
    labelDy: 12,
  },
];

export const MAP_VIEWBOX = {
  width: 390,
  height: 450,
} as const;

const MIN_LNG = 72.57;
const MAX_LAT = 32.73;
const MIN_LAT = 8.09;
const MEAN_LAT_RAD = (20.41 * Math.PI) / 180;
const COS_FACTOR = Math.cos(MEAN_LAT_RAD);

const ROUTE_TOP_Y = 66;
const ROUTE_BOTTOM_Y = 398;
const ROUTE_LEFT_X = 96;

const SCALE_Y = (ROUTE_BOTTOM_Y - ROUTE_TOP_Y) / (MAX_LAT - MIN_LAT);
const SCALE_X = SCALE_Y * COS_FACTOR;

export interface ProjectedPoint {
  x: number;
  y: number;
}

export function projectLatLngToSvg(lat: number, lng: number): ProjectedPoint {
  return {
    x: ROUTE_LEFT_X + (lng - MIN_LNG) * SCALE_X,
    y: ROUTE_TOP_Y + (MAX_LAT - lat) * SCALE_Y,
  };
}

/**
 * Exact marker positions (percent x, y) on /assets/aistudio/Playful_Pink_India_Travel_Map_ff4868bf.png
 * (1239 x 1269) so interactive overlays align to the pixel.
 */
export const REFERENCE_MAP_IMAGE =
  '/assets/aistudio/Playful_Pink_India_Travel_Map_ff4868bf.png';

export const REFERENCE_MAP_STOPS: ProjectedPoint[] = [
  { x: 28.56, y: 15.31 }, // 1 Jammu
  { x: 33.33, y: 16.39 }, // 2 Dharamshala
  { x: 29.02, y: 18.73 }, // 3 Amritsar
  { x: 35.69, y: 26.19 }, // 4 Delhi
  { x: 31.89, y: 32.59 }, // 5 Jaipur (yellow marker with illustrated Gulaabo parked beside it)
  { x: 31.83, y: 37.72 }, // 6 Kota
  { x: 22.08, y: 43.04 }, // 7 Ahmedabad
  { x: 24.05, y: 45.55 }, // 8 Vadodara
  { x: 23.41, y: 50.95 }, // 9 Mumbai
  { x: 28.57, y: 56.82 }, // 10 Pune
  { x: 28.65, y: 64.38 }, // 11 Goa
  { x: 37.45, y: 69.98 }, // 12 Bangalore
  { x: 44.87, y: 74.99 }, // 13 Pondicherry
  { x: 34.87, y: 79.2 }, // 14 Kochi
  { x: 37.77, y: 86.52 }, // 15 Thiruvananthapuram
  { x: 38.42, y: 88.89 }, // 16 Kanyakumari
];

export const PROJECTED_STOPS: Array<RouteStop & ProjectedPoint> =
  ROUTE_STOPS.map((stop, index) => ({
    ...stop,
    ...(REFERENCE_MAP_STOPS[index] ?? projectLatLngToSvg(stop.lat, stop.lng)),
  }));

export function getStopStatus(index: number, currentIndex: number): StopStatus {
  if (index < currentIndex) return 'visited';
  if (index === currentIndex) return 'current';
  if (index === currentIndex + 1) return 'next';
  return 'upcoming';
}

export function getStopStatusLabel(status: StopStatus): string {
  switch (status) {
    case 'visited':
      return 'Visited';
    case 'current':
      return 'Current stop';
    case 'next':
      return 'Next stop';
    case 'upcoming':
      return 'Upcoming';
  }
}

export function buildPolylinePoints(
  points: ProjectedPoint[],
  endIndexFloat: number,
): string {
  if (points.length === 0) return '';
  const clamped = Math.max(0, Math.min(points.length - 1, endIndexFloat));
  const wholeIndex = Math.floor(clamped);
  const fraction = clamped - wholeIndex;

  const coords: string[] = [];
  for (let i = 0; i <= wholeIndex; i++) {
    coords.push(`${points[i].x.toFixed(1)},${points[i].y.toFixed(1)}`);
  }

  if (fraction > 0 && wholeIndex < points.length - 1) {
    const a = points[wholeIndex];
    const b = points[wholeIndex + 1];
    const x = a.x + (b.x - a.x) * fraction;
    const y = a.y + (b.y - a.y) * fraction;
    coords.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return coords.join(' ');
}

export function getInterpolatedPoint(
  points: ProjectedPoint[],
  indexFloat: number,
): ProjectedPoint {
  if (points.length === 0) return { x: 0, y: 0 };
  const clamped = Math.max(0, Math.min(points.length - 1, indexFloat));
  const wholeIndex = Math.floor(clamped);
  const fraction = clamped - wholeIndex;

  if (fraction === 0 || wholeIndex >= points.length - 1) {
    return points[wholeIndex];
  }

  const a = points[wholeIndex];
  const b = points[wholeIndex + 1];
  return {
    x: a.x + (b.x - a.x) * fraction,
    y: a.y + (b.y - a.y) * fraction,
  };
}

export function getGulaaboAnchorOffset(stop: RouteStop): ProjectedPoint {
  // Position Gulaabo neatly beside the current city dot, on the side opposite its label
  if (stop.labelSide === 'right') {
    return { x: -46, y: -24 };
  }
  return { x: 11, y: -24 };
}

export function getInterpolatedGulaaboOffset(
  stops: RouteStop[],
  indexFloat: number,
): ProjectedPoint {
  const clamped = Math.max(0, Math.min(stops.length - 1, indexFloat));
  const wholeIndex = Math.floor(clamped);
  const fraction = clamped - wholeIndex;

  const a = getGulaaboAnchorOffset(stops[wholeIndex]);
  if (fraction === 0 || wholeIndex >= stops.length - 1) {
    return a;
  }

  const b = getGulaaboAnchorOffset(stops[wholeIndex + 1]);
  return {
    x: a.x + (b.x - a.x) * fraction,
    y: a.y + (b.y - a.y) * fraction,
  };
}
