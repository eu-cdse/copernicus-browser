import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Geometry } from 'geojson';
import { boundsToJson, latLngToJson } from '../../utils/leafletBounds.utils';
import type { BoundsLike, SerializedLatLng, SerializedLatLngBounds } from '../../utils/leafletBounds.utils';

export interface PoiState {
  position: SerializedLatLng | null;
  geometry: Geometry | null;
  bounds: SerializedLatLngBounds | null;
  lastEdited: string | null;
}

interface SetPoiPayload {
  position: SerializedLatLng | null;
  geometry: Geometry;
  bounds: SerializedLatLngBounds | null;
}

// Callers pass the marker's L.LatLng and Leaflet bounds; `prepare` converts them to plain objects.
interface SetPoiInput {
  position: SerializedLatLng;
  geometry: Geometry;
  bounds: BoundsLike;
}

const initialState: PoiState = {
  position: null,
  geometry: null,
  bounds: null,
  lastEdited: null,
};

export const poiSlice = createSlice({
  name: 'poi',
  initialState,
  reducers: {
    set: {
      reducer: (state, action: PayloadAction<SetPoiPayload>) => {
        state.position = action.payload.position;
        state.geometry = action.payload.geometry;
        state.bounds = action.payload.bounds;
        state.lastEdited = new Date().toISOString();
      },
      // latLngToJson copies the position: the marker's L.LatLng is Leaflet's live object, mutated in
      // place while dragging, so storing it would let Immer freeze it and break the next drag.
      prepare: (payload: SetPoiInput) => ({
        payload: {
          ...payload,
          position: latLngToJson(payload.position),
          bounds: boundsToJson(payload.bounds),
        },
      }),
    },
    reset: (state) => {
      state.position = null;
      state.geometry = null;
      state.bounds = null;
      // Bump lastEdited so the map marker is force-remounted on reset.
      state.lastEdited = new Date().toISOString();
    },
  },
});
