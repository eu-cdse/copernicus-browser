// Importing dataSourceHandlers first avoids a circular-import ordering issue between
// DataSourceHandler.js and the concrete handlers (same approach as CLMSDataSourceHandler.test.js).
import './dataSourceHandlers';
import L from 'leaflet';
import Sentinel1DataSourceHandler from './Sentinel1DataSourceHandler';
import { S1_CDAS_IW_VVVH, S1_CDAS_EW_HHHV } from './dataSourceConstants';

const toPlain = (south, west, north, east) => ({ south, west, north, east });
const toLegacy = (south, west, north, east) => ({
  _southWest: { lat: south, lng: west },
  _northEast: { lat: north, lng: east },
});
const toLeaflet = (south, west, north, east) => L.latLngBounds([south, west], [north, east]);

describe('Sentinel1DataSourceHandler getPreselectedDataset', () => {
  let handler;

  beforeEach(() => {
    handler = new Sentinel1DataSourceHandler();
    handler.datasets = [S1_CDAS_IW_VVVH, S1_CDAS_EW_HHHV];
    handler.defaultPreselectedDataset = S1_CDAS_IW_VVVH;
    handler.preselectedDatasets = new Set([S1_CDAS_IW_VVVH]);
  });

  test.each([
    ['polar north (south > 70)', [75, 10, 80, 20], S1_CDAS_EW_HHHV],
    ['polar south (north < -55)', [-80, 10, -60, 20], S1_CDAS_EW_HHHV],
    ['mid latitude', [40, 10, 50, 20], S1_CDAS_IW_VVVH],
  ])('%s gives the same result for every bounds shape', (_label, coords, expected) => {
    expect(handler.getPreselectedDataset(toLeaflet(...coords))).toBe(expected);
    expect(handler.getPreselectedDataset(toPlain(...coords))).toBe(expected);
    expect(handler.getPreselectedDataset(toLegacy(...coords))).toBe(expected);
  });

  test('falls back to the default dataset in polar regions when no EW dataset exists', () => {
    handler.datasets = [S1_CDAS_IW_VVVH];

    expect(handler.getPreselectedDataset(toPlain(75, 10, 80, 20))).toBe(S1_CDAS_IW_VVVH);
  });

  test.each([[null], [undefined]])('does not throw for %s bounds and returns the default', (bounds) => {
    expect(() => handler.getPreselectedDataset(bounds)).not.toThrow();
    expect(handler.getPreselectedDataset(bounds)).toBe(S1_CDAS_IW_VVVH);
  });
});
