import L from 'leaflet';
import {
  boundsToJson,
  boundsFromJson,
  toLatLngBounds,
  requireBoundsJson,
  toLeafletBoundsTuple,
  pixelBoundsToJson,
  latLngToJson,
} from './leafletBounds.utils';

const PLAIN = { south: 10, west: 20, north: 30, east: 40 };
const LEGACY = { _southWest: { lat: 10, lng: 20 }, _northEast: { lat: 30, lng: 40 } };
const leafletBounds = () => L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));

describe('boundsToJson', () => {
  test('converts L.LatLngBounds to the plain shape', () => {
    expect(boundsToJson(leafletBounds())).toEqual(PLAIN);
  });

  test('result is a plain object', () => {
    const result = boundsToJson(leafletBounds());
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
  });

  test('plain input is copied', () => {
    const result = boundsToJson(PLAIN);
    expect(result).toEqual(PLAIN);
    expect(result).not.toBe(PLAIN);
  });

  test('converts the legacy serialized shape', () => {
    expect(boundsToJson(LEGACY)).toEqual(PLAIN);
  });

  test.each([null, undefined])('returns null for %s', (input) => {
    expect(boundsToJson(input)).toBeNull();
  });

  test.each([
    ['an empty object', {}],
    ['string coordinates', { south: '10', west: '20', north: '30', east: '40' }],
    ['a partial legacy shape', { _southWest: { lat: 10, lng: 20 } }],
  ])('returns null for malformed input (%s) instead of throwing', (_label, input) => {
    expect(boundsToJson(input as never)).toBeNull();
  });
});

describe('boundsFromJson', () => {
  test('returns null for malformed input instead of throwing', () => {
    expect(boundsFromJson({} as never)).toBeNull();
  });

  test('round trips L.LatLngBounds -> json -> L.LatLngBounds', () => {
    const original = leafletBounds();
    const restored = boundsFromJson(boundsToJson(original));
    expect(restored).toBeInstanceOf(L.LatLngBounds);
    expect(restored!.equals(original)).toBe(true);
  });

  test('is idempotent and returns the same instance for a Leaflet input', () => {
    const original = leafletBounds();
    expect(boundsFromJson(original)).toBe(original);
  });

  test('builds L.LatLngBounds from the plain shape', () => {
    const result = boundsFromJson(PLAIN)!;
    expect(result).toBeInstanceOf(L.LatLngBounds);
    expect(result.getSouth()).toBe(10);
    expect(result.getWest()).toBe(20);
    expect(result.getNorth()).toBe(30);
    expect(result.getEast()).toBe(40);
  });

  test('builds L.LatLngBounds from the legacy shape', () => {
    const result = boundsFromJson(LEGACY)!;
    expect(result).toBeInstanceOf(L.LatLngBounds);
    expect(boundsToJson(result)).toEqual(PLAIN);
  });

  test.each([null, undefined])('returns null for %s', (input) => {
    expect(boundsFromJson(input)).toBeNull();
  });
});

describe('requireBoundsJson', () => {
  test('returns the plain shape for valid input', () => {
    expect(requireBoundsJson(LEGACY)).toEqual(PLAIN);
  });

  test.each([[null], [{}]])('throws a descriptive TypeError for %p', (input) => {
    expect(() => requireBoundsJson(input as never)).toThrow(TypeError);
    expect(() => requireBoundsJson(input as never)).toThrow(/Expected bounds/);
  });
});

describe('toLatLngBounds', () => {
  test.each([[null], [{}]])('throws a descriptive TypeError for %p', (input) => {
    expect(() => toLatLngBounds(input as never)).toThrow(/Expected bounds/);
  });

  test.each([
    ['leaflet', leafletBounds()],
    ['plain', PLAIN],
    ['legacy', LEGACY],
  ])('returns L.LatLngBounds for %s input', (_name, input) => {
    const result = toLatLngBounds(input);
    expect(result).toBeInstanceOf(L.LatLngBounds);
    expect(boundsToJson(result)).toEqual(PLAIN);
  });
});

describe('toLeafletBoundsTuple', () => {
  test.each([
    ['leaflet', leafletBounds()],
    ['plain', PLAIN],
    ['legacy', LEGACY],
  ])('returns [[s, w], [n, e]] for %s input', (_name, input) => {
    expect(toLeafletBoundsTuple(input)).toEqual([
      [10, 20],
      [30, 40],
    ]);
  });

  test.each([null, undefined])('returns null for %s', (input) => {
    expect(toLeafletBoundsTuple(input)).toBeNull();
  });
});

describe('pixelBoundsToJson', () => {
  test('converts L.bounds to plain object', () => {
    const result = pixelBoundsToJson(L.bounds(L.point(1, 2), L.point(3, 4)));
    expect(result).toEqual({ min: { x: 1, y: 2 }, max: { x: 3, y: 4 } });
    expect(Object.getPrototypeOf(result!.min)).toBe(Object.prototype);
  });

  test('accepts a plain object', () => {
    expect(pixelBoundsToJson({ min: { x: 1, y: 2 }, max: { x: 3, y: 4 } })).toEqual({
      min: { x: 1, y: 2 },
      max: { x: 3, y: 4 },
    });
  });

  test('returns null for null, missing min and missing max', () => {
    expect(pixelBoundsToJson(null)).toBeNull();
    expect(pixelBoundsToJson(undefined)).toBeNull();
    expect(pixelBoundsToJson({ max: { x: 3, y: 4 } })).toBeNull();
    expect(pixelBoundsToJson({ min: { x: 1, y: 2 } })).toBeNull();
  });
});

describe('latLngToJson', () => {
  test('returns a copy, not the same object', () => {
    const input = { lat: 1, lng: 2 };
    const result = latLngToJson(input);
    expect(result).toEqual(input);
    expect(result).not.toBe(input);
  });

  test('copies an L.LatLng into a plain object', () => {
    const result = latLngToJson(L.latLng(5, 6));
    expect(result).toEqual({ lat: 5, lng: 6 });
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
  });

  test('returns null for null/undefined', () => {
    expect(latLngToJson(null)).toBeNull();
    expect(latLngToJson(undefined)).toBeNull();
  });
});
