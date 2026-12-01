import React from 'react';
import { Provider } from 'react-redux';
import { act, render, waitFor } from '@testing-library/react';

import TerrainViewer from './TerrainViewer';
import store, { mainMapSlice, terrainViewerSlice, themesSlice, visualizationSlice } from '../store';
import { getLayerFromParams } from '../Controls/ImgDownload/ImageDownload.utils';
import { getBoundsFrom3DPosition } from './TerrainViewer.utils';

jest.mock('../Controls/ImgDownload/ImageDownload.utils', () => ({
  getLayerFromParams: jest.fn(),
}));
jest.mock('../Controls/Controls', () => ({ __esModule: true, default: () => null }));
jest.mock('./icons/icon-sun.svg?react', () => ({ __esModule: true, default: () => null }));
jest.mock('../App', () => ({ getGetMapAuthToken: jest.fn() }));
jest.mock('../Tools/SearchPanel/dataSourceHandlers/dataSourceHandlers', () => ({
  getDataSourceHandler: jest.fn(() => null),
}));
jest.mock('./TerrainViewer.utils', () => ({
  ...jest.requireActual('./TerrainViewer.utils'),
  getBoundsFrom3DPosition: jest.fn(),
}));

const VIEWER_ID = 'viewer-1';
const FAKE_BOUNDS = {
  bounds: { _southWest: { lat: 1, lng: 2 }, _northEast: { lat: 3, lng: 4 } },
  pixelBounds: { min: { x: 0, y: 0 }, max: { x: 800, y: 600 } },
};

const WINDOW_FUNCTIONS = [
  'create3DViewer',
  'close3DViewer',
  'set3DPosition',
  'set3DLocale',
  'set3DSunTime',
  'set3DSettings',
  'set3DDemProvider',
  'reload3DTextures',
  'clearTextureCache',
  'clearTextures',
  'refresh3DTiles',
  'animate3D',
];

const renderViewer = () =>
  render(
    <Provider store={store}>
      <TerrainViewer />
    </Provider>,
  );

const setCamera = (camera) =>
  act(() => {
    store.dispatch(terrainViewerSlice.actions.setTerrainViewerSettings(camera));
  });

describe('TerrainViewer', () => {
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    WINDOW_FUNCTIONS.forEach((name) => {
      window[name] = jest.fn();
    });
    window.create3DViewer.mockReturnValue(VIEWER_ID);
    getBoundsFrom3DPosition.mockReturnValue(FAKE_BOUNDS);
    getLayerFromParams.mockResolvedValue({
      collectionId: 'col',
      updateLayerFromServiceIfNeeded: jest.fn().mockResolvedValue(undefined),
    });

    jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(800);
    jest.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(600);

    store.dispatch(terrainViewerSlice.actions.setTerrainViewerId(null));
    store.dispatch(terrainViewerSlice.actions.resetTerrainViewerSettings());
    store.dispatch(mainMapSlice.actions.setIs3D(true));
  });

  afterEach(() => {
    act(() => {
      store.dispatch(mainMapSlice.actions.setIs3D(false));
      store.dispatch(terrainViewerSlice.actions.setTerrainViewerId(null));
      // Reset the shared singleton store so tests stay independent, even when an assertion fails.
      store.dispatch(visualizationSlice.actions.reset());
      store.dispatch(visualizationSlice.actions.setMosaickingOrder(undefined));
      store.dispatch(themesSlice.actions.setDataSourcesInitialized(false));
    });
    jest.restoreAllMocks();
    WINDOW_FUNCTIONS.forEach((name) => {
      delete window[name];
    });
  });

  const renderWithViewer = async () => {
    const view = renderViewer();
    await waitFor(() => expect(store.getState().terrainViewer.id).toBe(VIEWER_ID));
    return view;
  };

  const resizeCalls = (spy) => spy.mock.calls.filter(([type]) => type === 'resize');

  it('keeps the resize listener working after re-renders and adds/removes the same handler', async () => {
    const addSpy = jest.spyOn(window, 'addEventListener');
    const removeSpy = jest.spyOn(window, 'removeEventListener');

    const { unmount } = await renderWithViewer();

    // Changing the camera re-renders the component and changes the identity of onResize.
    setCamera({ x: 1000, y: 2000, z: 5000, rotH: 15, rotV: 25 });
    setCamera({ x: 3000, y: 4000, z: 6000, rotH: 30, rotV: 40 });

    // The listener is registered once, not re-registered on each re-render.
    expect(resizeCalls(addSpy)).toHaveLength(1);

    act(() => {
      store.dispatch(mainMapSlice.actions.setBounds({ bounds: null, pixelBounds: null }));
    });
    getBoundsFrom3DPosition.mockClear();

    act(() => {
      window.dispatchEvent(new Event('resize'));
    });

    // The handler reads the latest camera, not the one from when it was registered.
    expect(getBoundsFrom3DPosition).toHaveBeenCalledWith({
      x: 3000,
      y: 4000,
      z: 6000,
      rotH: 30,
      rotV: 40,
      width: 800,
      height: 600,
    });
    // the store keeps bounds as plain { south, west, north, east } (mainMapSlice.setBounds prepare, #1370)
    expect(store.getState().mainMap.bounds).toEqual({ south: 1, west: 2, north: 3, east: 4 });
    expect(store.getState().mainMap.pixelBounds).toEqual(FAKE_BOUNDS.pixelBounds);

    unmount();

    const added = resizeCalls(addSpy).map(([, handler]) => handler);
    const removed = resizeCalls(removeSpy).map(([, handler]) => handler);
    expect(added).toHaveLength(1);
    expect(removed).toHaveLength(1);
    expect(removed[0]).toBe(added[0]);
  });

  it('closes the viewer with the current id and removes the resize listener on unmount', async () => {
    const addSpy = jest.spyOn(window, 'addEventListener');
    const removeSpy = jest.spyOn(window, 'removeEventListener');

    const { unmount } = await renderWithViewer();
    setCamera({ x: 1000, y: 2000, z: 5000, rotH: 15, rotV: 25 });
    window.close3DViewer.mockClear();

    unmount();

    expect(window.close3DViewer).toHaveBeenCalledTimes(1);
    expect(window.close3DViewer).toHaveBeenCalledWith(VIEWER_ID);
    expect(resizeCalls(removeSpy)[0][1]).toBe(resizeCalls(addSpy)[0][1]);

    // After unmount, resizing no longer touches the store.
    getBoundsFrom3DPosition.mockClear();
    window.dispatchEvent(new Event('resize'));
    expect(getBoundsFrom3DPosition).not.toHaveBeenCalled();
  });

  it('does not close a viewer on unmount when none was created', async () => {
    window.create3DViewer.mockReturnValue(undefined);
    const addSpy = jest.spyOn(window, 'addEventListener');

    const { unmount } = renderViewer();
    // Let the async init run, so create3DViewer is really reached and returns no id.
    await waitFor(() => expect(window.create3DViewer).toHaveBeenCalled());
    await act(async () => {});
    unmount();

    expect(window.close3DViewer).not.toHaveBeenCalled();
    expect(resizeCalls(addSpy)).toHaveLength(0);
  });

  it('reloads the layer with the new mosaickingOrder when it changes', async () => {
    act(() => {
      store.dispatch(themesSlice.actions.setDataSourcesInitialized(true));
      store.dispatch(
        visualizationSlice.actions.setVisualizationParams({
          datasetId: 'DATASET',
          layerId: 'LAYER',
          visibleOnMap: true,
        }),
      );
      store.dispatch(visualizationSlice.actions.setMosaickingOrder('mostRecent'));
    });

    await renderWithViewer();
    await waitFor(() => expect(getLayerFromParams).toHaveBeenCalled());
    // Let the pending async layer load settle before measuring.
    await act(async () => {});
    getLayerFromParams.mockClear();

    act(() => {
      store.dispatch(visualizationSlice.actions.setMosaickingOrder('leastRecent'));
    });

    await waitFor(() => expect(getLayerFromParams).toHaveBeenCalled());
    expect(getLayerFromParams).toHaveBeenLastCalledWith(
      expect.objectContaining({ mosaickingOrder: 'leastRecent', datasetId: 'DATASET', layerId: 'LAYER' }),
    );
  });
});
