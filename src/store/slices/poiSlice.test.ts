import L from 'leaflet';
import type { Geometry } from 'geojson';
import { poiSlice, PoiState } from './poiSlice';

const { set, reset } = poiSlice.actions;

const getInitialState = (): PoiState => ({
  position: null,
  geometry: null,
  bounds: null,
  lastEdited: null,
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

const leafletBounds = () => L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));

describe('poiSlice reducer', () => {
  describe('set', () => {
    test('stores L.LatLng and L.LatLngBounds as plain objects', () => {
      const state = poiSlice.reducer(
        getInitialState(),
        set({ position: L.latLng(20, 30), geometry: GEOMETRY, bounds: leafletBounds() }),
      );

      expect(state.position).toEqual({ lat: 20, lng: 30 });
      expect(Object.getPrototypeOf(state.position)).toBe(Object.prototype);
      expect(state.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
      expect(Object.getPrototypeOf(state.bounds)).toBe(Object.prototype);
      expect(state.geometry).toEqual(GEOMETRY);
      expect(state.lastEdited).not.toBeNull();
    });

    test('the action payload itself is plain', () => {
      const action = set({ position: L.latLng(20, 30), geometry: GEOMETRY, bounds: leafletBounds() });

      expect(action.payload.position).not.toBeInstanceOf(L.LatLng);
      expect(action.payload.bounds).not.toBeInstanceOf(L.LatLngBounds);
    });

    test("stores a copy of the position, not the marker's live L.LatLng", () => {
      const markerLatLng = L.latLng(20, 30);
      const state = poiSlice.reducer(
        getInitialState(),
        set({ position: markerLatLng, geometry: GEOMETRY, bounds: leafletBounds() }),
      );

      expect(state.position).not.toBe(markerLatLng);

      // Leaflet mutates the marker's LatLng in place while dragging; the store must not follow it.
      markerLatLng.lat = 50;
      expect(state.position).toEqual({ lat: 20, lng: 30 });
    });

    test('each set produces a new position object, even for the same marker LatLng', () => {
      const markerLatLng = L.latLng(20, 30);
      const first = poiSlice.reducer(
        getInitialState(),
        set({ position: markerLatLng, geometry: GEOMETRY, bounds: leafletBounds() }),
      );
      markerLatLng.lat = 25;
      const second = poiSlice.reducer(
        first,
        set({ position: markerLatLng, geometry: GEOMETRY, bounds: leafletBounds() }),
      );

      // POI.jsx compares positions by reference to re-enable dragging after each move.
      expect(second.position).not.toBe(first.position);
      expect(second.position).toEqual({ lat: 25, lng: 30 });
    });

    test('keeps plain position and bounds as they are', () => {
      const bounds = { south: 1, west: 2, north: 3, east: 4 };
      const state = poiSlice.reducer(
        getInitialState(),
        set({ position: { lat: 2, lng: 3 }, geometry: GEOMETRY, bounds }),
      );

      expect(state.position).toEqual({ lat: 2, lng: 3 });
      expect(state.bounds).toEqual(bounds);
    });
  });

  describe('reset', () => {
    test('clears position, geometry and bounds and bumps lastEdited', () => {
      let state = poiSlice.reducer(
        getInitialState(),
        set({ position: L.latLng(20, 30), geometry: GEOMETRY, bounds: leafletBounds() }),
      );
      state = poiSlice.reducer(state, reset());

      expect(state.position).toBeNull();
      expect(state.geometry).toBeNull();
      expect(state.bounds).toBeNull();
      expect(state.lastEdited).not.toBeNull();
    });
  });
});
