import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Geometry } from 'geojson';
import { boundsToJson } from '../../utils/leafletBounds.utils';
import type { BoundsLike, SerializedLatLngBounds } from '../../utils/leafletBounds.utils';

export interface LoiState {
  geometry: Geometry | null;
  bounds: SerializedLatLngBounds | null;
  lastEdited: string | null;
}

interface SetLoiPayload {
  geometry: Geometry;
  bounds: SerializedLatLngBounds | null;
}

// Callers may pass Leaflet bounds; `prepare` converts them to plain objects.
interface SetLoiInput {
  geometry: Geometry;
  bounds: BoundsLike;
}

const initialState: LoiState = {
  geometry: null,
  bounds: null,
  lastEdited: null,
};

export const loiSlice = createSlice({
  name: 'loi',
  initialState,
  reducers: {
    set: {
      reducer: (state, action: PayloadAction<SetLoiPayload>) => {
        state.geometry = action.payload.geometry;
        state.bounds = action.payload.bounds;
        state.lastEdited = new Date().toISOString();
      },
      prepare: (payload: SetLoiInput) => ({
        payload: { ...payload, bounds: boundsToJson(payload.bounds) },
      }),
    },
    reset: (state) => {
      state.geometry = null;
      state.bounds = null;
      state.lastEdited = null;
    },
  },
});
