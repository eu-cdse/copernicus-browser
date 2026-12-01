import L from 'leaflet';
import { mainMapSlice } from './mainMapSlice';

const { setBounds, reset } = mainMapSlice.actions;

const leafletBounds = () => L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));
const leafletPixelBounds = () => L.bounds(L.point(0, 0), L.point(1024, 768));

const isPlainObject = (value: unknown) => Object.getPrototypeOf(value) === Object.prototype;

describe('mainMapSlice reducer', () => {
  describe('setBounds', () => {
    test('stores L.LatLngBounds as a plain {south, west, north, east} object', () => {
      const state = mainMapSlice.reducer(
        undefined,
        setBounds({ bounds: leafletBounds(), pixelBounds: leafletPixelBounds() }),
      );

      expect(state.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
      expect(isPlainObject(state.bounds)).toBe(true);
    });

    test('stores L.Bounds as plain {min: {x, y}, max: {x, y}} objects', () => {
      const state = mainMapSlice.reducer(
        undefined,
        setBounds({ bounds: leafletBounds(), pixelBounds: leafletPixelBounds() }),
      );

      expect(state.pixelBounds).toEqual({ min: { x: 0, y: 0 }, max: { x: 1024, y: 768 } });
      expect(isPlainObject(state.pixelBounds)).toBe(true);
      expect(isPlainObject(state.pixelBounds!.min)).toBe(true);
      expect(isPlainObject(state.pixelBounds!.max)).toBe(true);
    });

    test('the action payload itself is plain', () => {
      const action = setBounds({ bounds: leafletBounds(), pixelBounds: leafletPixelBounds() });

      expect(action.payload.bounds).not.toBeInstanceOf(L.LatLngBounds);
      expect(action.payload.pixelBounds).not.toBeInstanceOf(L.Bounds);
      expect(action.payload.bounds).toEqual({ south: 10, west: 20, north: 30, east: 40 });
      expect(action.payload.pixelBounds).toEqual({ min: { x: 0, y: 0 }, max: { x: 1024, y: 768 } });
    });

    test('keeps plain bounds as they are, stored as copies', () => {
      const bounds = { south: 1, west: 2, north: 3, east: 4 };
      const pixelBounds = { min: { x: 0, y: 0 }, max: { x: 10, y: 20 } };
      const state = mainMapSlice.reducer(undefined, setBounds({ bounds, pixelBounds }));

      expect(state.bounds).toEqual(bounds);
      expect(state.pixelBounds).toEqual(pixelBounds);
      // Copies, so Immer never freezes the caller's own objects.
      expect(state.bounds).not.toBe(bounds);
      expect(state.pixelBounds).not.toBe(pixelBounds);
    });

    test('a later setBounds replaces both fields', () => {
      let state = mainMapSlice.reducer(
        undefined,
        setBounds({ bounds: leafletBounds(), pixelBounds: leafletPixelBounds() }),
      );
      state = mainMapSlice.reducer(
        state,
        setBounds({
          bounds: { south: 1, west: 2, north: 3, east: 4 },
          pixelBounds: { min: { x: 5, y: 6 }, max: { x: 7, y: 8 } },
        }),
      );

      expect(state.bounds).toEqual({ south: 1, west: 2, north: 3, east: 4 });
      expect(state.pixelBounds).toEqual({ min: { x: 5, y: 6 }, max: { x: 7, y: 8 } });
    });
  });

  describe('reset', () => {
    test('clears bounds and pixelBounds', () => {
      let state = mainMapSlice.reducer(
        undefined,
        setBounds({ bounds: leafletBounds(), pixelBounds: leafletPixelBounds() }),
      );
      state = mainMapSlice.reducer(state, reset());

      expect(state.bounds).toBeNull();
      expect(state.pixelBounds).toBeNull();
    });
  });
});
