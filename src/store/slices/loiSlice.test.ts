import L from 'leaflet';
import type { Geometry } from 'geojson';
import { loiSlice, LoiState } from './loiSlice';

const { set, reset } = loiSlice.actions;

const getInitialState = (): LoiState => ({
  geometry: null,
  bounds: null,
  lastEdited: null,
});

const GEOMETRY: Geometry = {
  type: 'LineString',
  coordinates: [
    [20, 10],
    [40, 30],
  ],
};

const leafletBounds = () => L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));

describe('loiSlice reducer', () => {
  describe('set', () => {
    test('stores L.LatLngBounds as a plain {south, west, north, east} object', () => {
      const state = loiSlice.reducer(getInitialState(), set({ geometry: GEOMETRY, bounds: leafletBounds() }));

      expect(state.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
      expect(Object.getPrototypeOf(state.bounds)).toBe(Object.prototype);
      expect(state.geometry).toEqual(GEOMETRY);
      expect(state.lastEdited).not.toBeNull();
    });

    test('the action payload itself is plain', () => {
      const action = set({ geometry: GEOMETRY, bounds: leafletBounds() });

      expect(action.payload.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
      expect(action.payload.bounds).not.toBeInstanceOf(L.LatLngBounds);
    });

    test('keeps plain bounds as they are, stored as a copy', () => {
      const bounds = { south: 1, west: 2, north: 3, east: 4 };
      const state = loiSlice.reducer(getInitialState(), set({ geometry: GEOMETRY, bounds }));

      expect(state.bounds).toEqual(bounds);
      // A copy, so Immer never freezes the caller's own object.
      expect(state.bounds).not.toBe(bounds);
    });
  });

  describe('reset', () => {
    test('clears geometry and bounds', () => {
      let state = loiSlice.reducer(getInitialState(), set({ geometry: GEOMETRY, bounds: leafletBounds() }));
      state = loiSlice.reducer(state, reset());

      expect(state.geometry).toBeNull();
      expect(state.bounds).toBeNull();
      expect(state.lastEdited).toBeNull();
    });
  });
});
