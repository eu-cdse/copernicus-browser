import L from 'leaflet';
import moment from 'moment';
import { configureStore, type Reducer } from '@reduxjs/toolkit';
import store, {
  aoiSlice,
  poiSlice,
  loiSlice,
  mainMapSlice,
  compareLayersSlice,
  timelapseSlice,
  visualizationSlice,
  pinsSlice,
  themesSlice,
} from './store';
import { serializableCheckOptions } from './store/serializableCheck';
import { COMPARE_OPTIONS } from './const';
import { ensureCorrectDataFusionFormat } from './utils';
import { establishCorrectDataFusionFormatInPins } from './Tools/Pins/Pin.utils';

const SERIALIZABLE_ERROR = /non-serializable value was detected/i;

const leafletBounds = () => L.latLngBounds(L.latLng(10, 20), L.latLng(30, 40));
const polygon = {
  type: 'Polygon' as const,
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

// The same middleware options the app uses, on a minimal store, so the checks below really are
// the app's own configuration (not a test-only copy).
const APP_REDUCERS = {
  aoi: aoiSlice.reducer,
  poi: poiSlice.reducer,
  loi: loiSlice.reducer,
  mainMap: mainMapSlice.reducer,
  compare: compareLayersSlice.reducer,
  timelapse: timelapseSlice.reducer,
  visualization: visualizationSlice.reducer,
  pins: pinsSlice.reducer,
  themes: themesSlice.reducer,
};

const buildCheckedStore = <R extends Record<string, Reducer>>(reducer: R = APP_REDUCERS as unknown as R) =>
  configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ serializableCheck: { ...serializableCheckOptions, warnAfter: 1000 } }),
  });

describe('store serializability check (#1050)', () => {
  let consoleError: jest.SpyInstance;

  beforeEach(() => {
    consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    consoleError.mockRestore();
  });

  const serializabilityErrors = () =>
    consoleError.mock.calls.filter((args) => SERIALIZABLE_ERROR.test(String(args[0])));

  test('the real store has the check enabled with the shared options', () => {
    // Dispatching a class instance somewhere that is NOT on the ignore list must be reported.
    store.dispatch({ type: 'tools/__probe__', payload: { instance: leafletBounds() } });
    expect(serializabilityErrors()).toHaveLength(1);
  });

  test('the initial state of the real store has no unlisted non-serializable values', () => {
    store.dispatch({ type: '@@probe/noop' });
    expect(serializabilityErrors()).toHaveLength(0);
  });

  test('the migrated slices accept Leaflet payloads without serializability errors', () => {
    const checked = buildCheckedStore();

    checked.dispatch(aoiSlice.actions.set({ geometry: polygon, bounds: leafletBounds() }));
    checked.dispatch(
      poiSlice.actions.set({ position: L.latLng(20, 30), geometry: polygon, bounds: leafletBounds() }),
    );
    checked.dispatch(loiSlice.actions.set({ geometry: polygon, bounds: leafletBounds() }));
    checked.dispatch(
      mainMapSlice.actions.setBounds({
        bounds: leafletBounds(),
        pixelBounds: L.bounds(L.point(0, 0), L.point(1024, 768)),
      }),
    );
    // the check runs on the state after every action, so the resets are checked too
    checked.dispatch(aoiSlice.actions.reset());
    checked.dispatch(poiSlice.actions.reset());
    checked.dispatch(loiSlice.actions.reset());

    expect(serializabilityErrors()).toHaveLength(0);
  });

  test('the stored state of every migrated field is a plain object', () => {
    const checked = buildCheckedStore();
    checked.dispatch(aoiSlice.actions.set({ geometry: polygon, bounds: leafletBounds() }));
    checked.dispatch(
      poiSlice.actions.set({ position: L.latLng(20, 30), geometry: polygon, bounds: leafletBounds() }),
    );
    checked.dispatch(loiSlice.actions.set({ geometry: polygon, bounds: leafletBounds() }));
    checked.dispatch(
      mainMapSlice.actions.setBounds({
        bounds: leafletBounds(),
        pixelBounds: L.bounds(L.point(0, 0), L.point(10, 10)),
      }),
    );

    const state = checked.getState();
    const plain = (value: unknown) => Object.getPrototypeOf(value) === Object.prototype;
    expect(plain(state.aoi.bounds)).toBe(true);
    expect(plain(state.poi.bounds)).toBe(true);
    expect(plain(state.poi.position)).toBe(true);
    expect(plain(state.loi.bounds)).toBe(true);
    expect(plain(state.mainMap.bounds)).toBe(true);
    expect(plain(state.mainMap.pixelBounds)).toBe(true);
  });

  test('a Leaflet instance stored outside the documented exceptions is still reported, with its path', () => {
    // reducer that (wrongly) keeps a class instance, like the pre-#1050 slices did
    const unsafe = buildCheckedStore({
      leaky: (state: unknown = null, action: { type: string; payload?: unknown }) =>
        action.type === 'leaky/set' ? action.payload : state,
    });
    unsafe.dispatch({ type: 'leaky/set', payload: leafletBounds() });

    const messages = serializabilityErrors().map((args) => args.join(' '));
    expect(messages.some((m) => m.includes('leaky'))).toBe(true);
  });

  test('an unlisted action carrying a Moment in a common payload key is still reported', () => {
    // payload.fromTime used to be ignored for every action; only the listed actions may carry Moments now
    const unsafe = buildCheckedStore({ sink: (state: unknown = null) => state });
    unsafe.dispatch({ type: 'sink/unlisted', payload: { fromTime: moment('2024-01-01') } });

    expect(serializabilityErrors().length).toBeGreaterThan(0);
  });

  describe('the documented exceptions stay ignored (until they are converted)', () => {
    test('Moment values in timelapse and compare', () => {
      const checked = buildCheckedStore();
      // timelapse/set is dispatched with parsed JSON (URLParamsParser), so its dates are ISO strings;
      // the reducer turns them into Moments, which the state paths cover.
      checked.dispatch(
        timelapseSlice.actions.set(
          JSON.parse('{"fromTime":"2024-01-01T00:00:00.000Z","toTime":"2024-02-01T00:00:00.000Z"}'),
        ),
      );
      expect(moment.isMoment(checked.getState().timelapse.fromTime)).toBe(true);
      checked.dispatch(
        compareLayersSlice.actions.addToCompare({ fromTime: moment('2024-01-01'), title: 'x' }),
      );

      expect(serializabilityErrors()).toHaveLength(0);
    });

    test('timelapse pins carrying Moments and data fusion timespans', () => {
      const checked = buildCheckedStore();
      checked.dispatch(
        timelapseSlice.actions.addPin({
          title: 'pin',
          datasetId: 'X',
          fromTime: moment('2024-01-01'),
          toTime: moment('2024-01-02'),
          dataFusion: [{ id: 'A', timespan: [moment('2024-01-01'), moment('2024-01-02')] }],
        }),
      );

      expect(serializabilityErrors()).toHaveLength(0);
    });

    test('Moment values dispatched to the timelapse and visualization time setters', () => {
      const checked = buildCheckedStore();
      checked.dispatch(timelapseSlice.actions.setFromTime(moment('2024-01-01')));
      checked.dispatch(timelapseSlice.actions.setToTime(moment('2024-02-01')));
      checked.dispatch(
        visualizationSlice.actions.setVisualizationTime({
          fromTime: moment('2024-01-01'),
          toTime: moment('2024-01-02'),
        }),
      );

      expect(serializabilityErrors()).toHaveLength(0);
    });

    describe('data fusion timespans (Moment / Date) in pins and visualization', () => {
      const dataFusion = () => [
        {
          id: 'CDAS_S2L2A',
          alias: 'S2L2A',
          // the shape used by the default Sentinel-2 highlight
          timespan: [new Date('2023-04-04T00:00:00.000Z'), new Date('2023-04-04T23:59:59.999Z')],
        },
      ];

      test('after the real helper turns them into Moments, in visualization.dataFusion', () => {
        const checked = buildCheckedStore();
        const fusion = ensureCorrectDataFusionFormat(dataFusion(), 'CDAS_S2L2A');
        expect(moment.isMoment(fusion[0].timespan[0])).toBe(true);

        checked.dispatch(visualizationSlice.actions.setVisualizationParams({ dataFusion: fusion }));

        expect(serializabilityErrors()).toHaveLength(0);
      });

      test('in pins restored from a share link or the backend', () => {
        const checked = buildCheckedStore();
        const pins = establishCorrectDataFusionFormatInPins([
          { _id: 'p1', title: 'pin', datasetId: 'CDAS_S2L2A', dataFusion: dataFusion() },
        ]);
        expect(moment.isMoment(pins[0].dataFusion[0].timespan[0])).toBe(true);

        checked.dispatch(pinsSlice.actions.updatePinsByType({ pins, pinType: 'SAVED_PINS' }));
        checked.dispatch(pinsSlice.actions.updateItems(checked.getState().pins.items));

        expect(serializabilityErrors()).toHaveLength(0);
      });
    });

    test('theme lists whose names are translated functions (mode and user-instance lists)', () => {
      const checked = buildCheckedStore();
      const themes = [{ id: 'a', name: () => 'Translated name' }];
      checked.dispatch(themesSlice.actions.setModeThemesList(themes));
      checked.dispatch(themesSlice.actions.setUserInstancesThemesList(themes));

      expect(serializabilityErrors()).toHaveLength(0);
    });

    test('plain theme lists (URL and RRD) are NOT exempt', () => {
      const checked = buildCheckedStore();
      checked.dispatch(themesSlice.actions.setUrlThemesList([{ id: 'u', name: 'Url theme' }]));
      checked.dispatch(themesSlice.actions.setRRDThemesList([{ id: 'r', name: 'RRD theme' }]));
      expect(serializabilityErrors()).toHaveLength(0);

      // a function in one of these lists is a real violation and must be reported - in the stored
      // state too, not only in the action (the state path is checked independently of the action)
      checked.dispatch(themesSlice.actions.setUrlThemesList([{ id: 'u', name: () => 'oops' }]));
      const messages = serializabilityErrors().map((args) => args.join(' '));
      expect(messages.some((m) => m.includes('themes.themesLists.url'))).toBe(true);
    });

    test('the compare mode with its label function', () => {
      const checked = buildCheckedStore();
      checked.dispatch(compareLayersSlice.actions.setCompareMode(COMPARE_OPTIONS.COMPARE_SPLIT));

      expect(serializabilityErrors()).toHaveLength(0);
    });
  });
});
