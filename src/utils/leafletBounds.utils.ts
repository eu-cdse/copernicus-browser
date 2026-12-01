import L from 'leaflet';

// Plain, serializable counterparts of the Leaflet classes we keep in Redux state.
// Redux state must not hold class instances (see #1050): reducers store these shapes
// and code that needs Leaflet methods rebuilds the instance at the point of use.

export interface SerializedLatLngBounds {
  south: number;
  west: number;
  north: number;
  east: number;
}

export interface SerializedPoint {
  x: number;
  y: number;
}

export interface SerializedPixelBounds {
  min: SerializedPoint;
  max: SerializedPoint;
}

export interface SerializedLatLng {
  lat: number;
  lng: number;
}

type LatLngLiteral = { lat: number; lng: number };

// Shape a JSON-serialized L.LatLngBounds has (e.g. old sessionStorage entries).
interface LegacyLatLngBounds {
  _southWest: LatLngLiteral;
  _northEast: LatLngLiteral;
}

export type BoundsLike = L.LatLngBounds | SerializedLatLngBounds | LegacyLatLngBounds;

const isSerializedBounds = (b: BoundsLike): b is SerializedLatLngBounds =>
  typeof (b as SerializedLatLngBounds).south === 'number' &&
  typeof (b as SerializedLatLngBounds).west === 'number' &&
  typeof (b as SerializedLatLngBounds).north === 'number' &&
  typeof (b as SerializedLatLngBounds).east === 'number';

const isLegacyBounds = (b: BoundsLike): b is LegacyLatLngBounds =>
  !(b instanceof L.LatLngBounds) &&
  !!(b as LegacyLatLngBounds)._southWest &&
  !!(b as LegacyLatLngBounds)._northEast;

export function boundsToJson(bounds: BoundsLike | null | undefined): SerializedLatLngBounds | null {
  if (!bounds) {
    return null;
  }
  if (isSerializedBounds(bounds)) {
    return { south: bounds.south, west: bounds.west, north: bounds.north, east: bounds.east };
  }
  if (isLegacyBounds(bounds)) {
    return {
      south: bounds._southWest.lat,
      west: bounds._southWest.lng,
      north: bounds._northEast.lat,
      east: bounds._northEast.lng,
    };
  }
  // Duck-typed rather than `instanceof`, so instances from a second Leaflet copy still work.
  if (typeof (bounds as L.LatLngBounds).getSouth === 'function') {
    bounds = bounds as L.LatLngBounds;
    return {
      south: bounds.getSouth(),
      west: bounds.getWest(),
      north: bounds.getNorth(),
      east: bounds.getEast(),
    };
  }
  // Malformed input (e.g. a corrupt sessionStorage entry) is treated as "no bounds".
  return null;
}

// Idempotent: an L.LatLngBounds is returned as-is, so helpers can call this on any input.
export function boundsFromJson(bounds: BoundsLike | null | undefined): L.LatLngBounds | null {
  if (!bounds) {
    return null;
  }
  if (bounds instanceof L.LatLngBounds) {
    return bounds;
  }
  const json = boundsToJson(bounds);
  if (!json) {
    return null;
  }
  return L.latLngBounds(L.latLng(json.south, json.west), L.latLng(json.north, json.east));
}

const invalidBoundsError = (bounds: unknown) =>
  new TypeError(
    `Expected bounds (L.LatLngBounds or {south, west, north, east}), got: ${JSON.stringify(bounds)}`,
  );

// The two helpers below are for code that requires bounds: they fail fast with a clear message
// instead of a later "cannot read properties of null" when given null or malformed input.
export function requireBoundsJson(bounds: BoundsLike): SerializedLatLngBounds {
  const result = boundsToJson(bounds);
  if (!result) {
    throw invalidBoundsError(bounds);
  }
  return result;
}

export function toLatLngBounds(bounds: BoundsLike): L.LatLngBounds {
  const result = boundsFromJson(bounds);
  if (!result) {
    throw invalidBoundsError(bounds);
  }
  return result;
}

// [[south, west], [north, east]] — accepted by react-leaflet components and map.fitBounds.
export function toLeafletBoundsTuple(
  bounds: BoundsLike | null | undefined,
): [[number, number], [number, number]] | null {
  const b = boundsToJson(bounds);
  if (!b) {
    return null;
  }
  return [
    [b.south, b.west],
    [b.north, b.east],
  ];
}

export function pixelBoundsToJson(
  pixelBounds: { min?: SerializedPoint; max?: SerializedPoint } | null | undefined,
): SerializedPixelBounds | null {
  if (!pixelBounds || !pixelBounds.min || !pixelBounds.max) {
    return null;
  }
  return {
    min: { x: pixelBounds.min.x, y: pixelBounds.min.y },
    max: { x: pixelBounds.max.x, y: pixelBounds.max.y },
  };
}

// Always returns a copy, so a live L.LatLng (e.g. a marker's) is never frozen by Immer.
export function latLngToJson(latLng: LatLngLiteral | null | undefined): SerializedLatLng | null {
  if (!latLng) {
    return null;
  }
  return { lat: latLng.lat, lng: latLng.lng };
}
