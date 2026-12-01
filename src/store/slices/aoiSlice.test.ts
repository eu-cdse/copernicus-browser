import L from 'leaflet';
import type { Geometry } from 'geojson';
import { aoiSlice, AoiState } from './aoiSlice';

const { set, reset } = aoiSlice.actions;

const getInitialState = (): AoiState => ({
  geometry: null,
  bounds: null,
  lastEdited: null,
  isPlacingVertex: false,
  isDrawing: false,
  shape: null,
  editMode: false,
  clearMap: false,
});

const GEOMETRY: Geometry = {
  type: 'Polygon',
  coordinates: [
    [
      [20, 10],
      [40, 10],
      [40, 30],
      [20, 30],
      [20, 10],
    ],
  ],
};

describe('aoiSlice reducer', () => {
  describe('set', () => {
    test('stores L.LatLngBounds as a plain {south, west, north, east} object', () => {
      const bounds = L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));
      const state = aoiSlice.reducer(getInitialState(), set({ geometry: GEOMETRY, bounds }));

      expect(state.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
      expect(Object.getPrototypeOf(state.bounds)).toBe(Object.prototype);
      expect(state.geometry).toEqual(GEOMETRY);
      expect(state.lastEdited).not.toBeNull();
    });

    test('converts the legacy {_southWest, _northEast} shape used by old session entries', () => {
      const legacyBounds = { _southWest: { lat: 10, lng: 20 }, _northEast: { lat: 30, lng: 40 } };
      const state = aoiSlice.reducer(getInitialState(), set({ geometry: GEOMETRY, bounds: legacyBounds }));

      expect(state.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
    });

    test('the action payload itself is plain', () => {
      const bounds = L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));
      const action = set({ geometry: GEOMETRY, bounds });

      expect(action.payload.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
      expect(Object.getPrototypeOf(action.payload.bounds)).toBe(Object.prototype);
      expect(action.payload.bounds).not.toBeInstanceOf(L.LatLngBounds);
    });

    test('handles null bounds', () => {
      const state = aoiSlice.reducer(getInitialState(), set({ geometry: null, bounds: null }));

      expect(state.bounds).toBeNull();
      expect(state.geometry).toBeNull();
    });

    test('keeps plain bounds as they are', () => {
      const bounds = { south: 1, west: 2, north: 3, east: 4 };
      const state = aoiSlice.reducer(getInitialState(), set({ geometry: GEOMETRY, bounds }));

      expect(state.bounds).toEqual(bounds);
    });

    test('isPlacingVertex defaults to false', () => {
      const initial = { ...getInitialState(), isPlacingVertex: true };
      const state = aoiSlice.reducer(initial, set({ geometry: GEOMETRY, bounds: null }));

      expect(state.isPlacingVertex).toBe(false);
    });

    test('isPlacingVertex is stored when provided', () => {
      const state = aoiSlice.reducer(
        getInitialState(),
        set({ geometry: GEOMETRY, bounds: null, isPlacingVertex: true }),
      );

      expect(state.isPlacingVertex).toBe(true);
    });
  });

  describe('reset', () => {
    test('clears bounds and geometry', () => {
      const bounds = L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));
      let state = aoiSlice.reducer(getInitialState(), set({ geometry: GEOMETRY, bounds }));
      state = aoiSlice.reducer(state, reset());

      expect(state.bounds).toBeNull();
      expect(state.geometry).toBeNull();
      expect(state.isPlacingVertex).toBe(false);
    });
  });
});
