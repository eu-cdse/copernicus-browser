import {
  CollectionFormInitialState,
  checkFormElementAccess,
  getCollectionFormConfig,
  getCollectionFormInitialState,
} from './collectionFormConfig.utils';
import { recursiveCollections, complementaryDataGroup } from './collectionFormConfig';
import { ODataCollections, ODataFilterOperator } from '../../../../api/OData/ODataTypes';
import { FilterElement } from '../../../../api/OData/FilterElement';
import { ODataAttributes } from '../../../../api/OData/assets/attributes';
import { findInstrumentConfigById } from '../../../../api/OData/ODataHelpers';
import { ACCESS_ROLES, EXPERT_ROLES } from '../../../../api/OData/assets/accessRoles';
import { hasRole } from '../../../../Auth/authHelpers';
import { STAC_COLLECTIONS } from '../../../../hooks/stacCollections';
import {
  CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION,
  CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
  CDSE_CCM_MR_THERMAL_LST_COLLECTION,
  S1_MONTHLY_MOSAIC_IW,
  S1_MONTHLY_MOSAIC_DH,
  COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
} from '../../../SearchPanel/dataSourceHandlers/dataSourceConstants';

jest.mock('../../../../Auth/authHelpers', () => ({
  hasRole: jest.fn(),
}));

describe('checkFormElementAccess', () => {
  test.each([
    [null, null, true],
    [undefined, null, true],
    [{}, null, true],
    [{ hasAccess: true }, null, true],
    [{ hasAccess: false }, null, false],
    [{ hasAccess: () => true }, null, true],
    [{ hasAccess: () => false }, null, false],
    [{ hasAccess: (token) => !!token }, 'token', true],
    [{ hasAccess: (token) => !!token }, null, false],
    [{ hasAccess: (props) => props?.userName === 'test' }, { userName: 'userName' }, false],
    [{ hasAccess: (props) => props?.userName === 'test' }, { userName: 'test' }, true],
    [{ hasAccess: (props) => props?.userName === 'test' }, 'test', false],
    [{ hasAccess: (props) => props?.userName === 'test' }, null, false],
    [{ hasAccess: (props) => props?.userName === 'test' }, {}, false],
    [{ hasAccess: (props) => props?.userName === 'test' }, { user: 'test' }, false],
  ])('checkFormElementAccess %p %p %p', (formElement, props, expected) => {
    expect(checkFormElementAccess(formElement, props)).toBe(expected);
  });
});

describe('getCollectionFormConfig', () => {
  const elem = (id, type = 'collection') => ({ id, type });

  test.each([
    [null, null, null],
    [undefined, null, null],
    [{}, null, null],
    [[], null, []],
    [[{}], null, [{}]],
    [[elem(1)], null, [elem(1)]],
    [[elem(1), elem(2), elem(3)], null, [elem(1), elem(2), elem(3)]],
    [[elem(1), { ...elem(2), hasAccess: false }, { ...elem(3), hasAccess: true }], null, [elem(1), elem(3)]],
    [
      [elem(1), { ...elem(2), hasAccess: () => false }, { ...elem(3), hasAccess: () => true }],
      null,
      [elem(1), elem(3)],
    ],

    [
      [{ ...elem(1), items: [elem(11, 'instrument'), elem(12, 'instrument'), elem(13, 'instrument')] }],
      null,
      [{ ...elem(1), items: [elem(11, 'instrument'), elem(12, 'instrument'), elem(13, 'instrument')] }],
    ],
    [
      [
        {
          ...elem(1),
          items: [elem(11, 'instrument'), elem(12, 'instrument'), elem(13, 'instrument')],
          hasAccess: false,
        },
      ],
      null,
      [],
    ],
    [
      [
        {
          ...elem(1),
          items: [
            { ...elem(11, 'instrument'), hasAccess: false },
            elem(12, 'instrument'),
            elem(13, 'instrument'),
          ],
        },
      ],
      null,
      [{ ...elem(1), items: [elem(12, 'instrument'), elem(13, 'instrument')] }],
    ],
    // Test nested group structure
    [
      [
        {
          ...elem(1),
          items: [
            {
              ...elem(11, 'group'),
              items: [elem(111, 'instrument'), elem(112, 'instrument')],
            },
          ],
        },
      ],
      null,
      [
        {
          ...elem(1),
          items: [
            {
              ...elem(11, 'group'),
              items: [elem(111, 'instrument'), elem(112, 'instrument')],
            },
          ],
        },
      ],
    ],
    // Test access control on nested items
    [
      [
        {
          ...elem(1),
          items: [
            {
              ...elem(11, 'group'),
              items: [{ ...elem(111, 'instrument'), hasAccess: false }, elem(112, 'instrument')],
            },
          ],
        },
      ],
      null,
      [
        {
          ...elem(1),
          items: [
            {
              ...elem(11, 'group'),
              items: [elem(112, 'instrument')],
            },
          ],
        },
      ],
    ],
  ])('getCollectionFormConfig %p %p %p', (formElement, props, expected) => {
    const collectionFormConfig = getCollectionFormConfig(formElement, props);

    if (!expected) {
      expect(collectionFormConfig).toBe(null);
    } else {
      expect(collectionFormConfig).toEqual(
        expect.arrayContaining(expected.map((e) => expect.objectContaining(e))),
      );
    }
  });
});

describe('getCollectionFormInitialState', () => {
  const createCollection = (id) => ({ id, type: 'collection', items: [] });
  const createInstrument = (id) => ({ id, type: 'instrument', items: [] });
  const createProductType = (id) => ({ id, type: 'productType', items: [] });
  const createGroup = (id, items = []) => ({ id, type: 'group', items });

  test.each([
    //empty form config, empty form state
    [null, null, undefined, CollectionFormInitialState],
    [null, {}, undefined, CollectionFormInitialState],
    [[], {}, undefined, CollectionFormInitialState],
    [[], { selectedCollections: {}, maxCc: {}, selectedFilters: {} }, undefined, CollectionFormInitialState],
    //empty form config, form state has some values
    [
      [],
      { selectedCollections: {}, maxCc: { C1: {} }, selectedFilters: { C1: [{ f1: 1 }] } },
      undefined,
      CollectionFormInitialState,
    ],
    //form config not empty, form state empty
    [[createCollection('C1')], null, undefined, CollectionFormInitialState],
    [[createCollection('C1')], {}, undefined, CollectionFormInitialState],
    [
      [createCollection('C1')],
      { selectedCollections: {}, maxCc: {}, selectedFilters: {} },
      undefined,
      CollectionFormInitialState,
    ],
    //form config not empty, form state not empty
    [
      [createCollection('C1')],
      {
        selectedCollections: {
          C1: {},
        },
        maxCc: {
          C1: 100,
        },
        selectedFilters: {},
      },
      undefined,
      {
        selectedCollections: {
          C1: {},
        },
        maxCc: {
          C1: 100,
        },
        selectedFilters: {},
      },
    ],
    //form state with collection C2 which is not defined in config
    [
      [createCollection('C1')],
      {
        selectedCollections: {
          C1: {},
          C2: {},
        },
        maxCc: {
          C1: 100,
          C2: {},
        },
        selectedFilters: {
          C1: { f1: 1 },
          C2: { f2: 2 },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {},
        },
        maxCc: {
          C1: 100,
        },
        selectedFilters: {
          C1: {},
        },
      },
    ],
    //form state with filter f1 which is not defined in config
    [
      [createCollection('C1')],
      {
        selectedCollections: {
          C1: {},
        },
        maxCc: {
          C1: 100,
        },
        selectedFilters: {
          C1: { f1: 1 },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {},
        },
        maxCc: {
          C1: 100,
        },
        selectedFilters: {
          C1: {},
        },
      },
    ],
    //form state with filter f1 which is defined in config
    [
      [
        {
          ...createCollection('C1'),
          additionalFilters: [{ id: 'f1' }],
        },
      ],
      {
        selectedCollections: {
          C1: {},
        },
        maxCc: {
          C1: 100,
        },
        selectedFilters: {
          C1: { f1: 1 },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {},
        },
        maxCc: {
          C1: 100,
        },
        selectedFilters: {
          C1: { f1: 1 },
        },
      },
    ],
    //form state does not have all properties from config
    [
      [createCollection('C1'), createCollection('C2')],
      { selectedCollections: { C1: {} } },
      undefined,
      { selectedCollections: { C1: {} } },
    ],
    //form state has one additional and is missing one filter
    [
      [
        {
          ...createCollection('C1'),
          additionalFilters: [{ id: 'f1', defaultValue: 1 }, { id: 'f2' }],
        },
      ],
      {
        selectedCollections: {
          C1: {},
          C2: {},
        },
        selectedFilters: {
          C1: { f2: 2, f3: 3 },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {},
        },
        selectedFilters: {
          C1: { f2: 2 },
        },
      },
    ],
    //f1 has default value, setDefaultValues option is set to false
    [
      [
        {
          ...createCollection('C1'),
          additionalFilters: [{ id: 'f1', defaultValue: 1 }, { id: 'f2' }],
        },
      ],
      {
        selectedCollections: {
          C1: {},
          C2: {},
        },
        selectedFilters: {
          C1: { f2: 2 },
        },
      },
      { setDefaultValues: false },
      {
        selectedCollections: {
          C1: {},
        },
        selectedFilters: {
          C1: { f2: 2 },
        },
      },
    ],
    //f1 has default value, setDefaultValues option is set to true
    [
      [
        {
          ...createCollection('C1'),
          additionalFilters: [{ id: 'f1', defaultValue: 1 }, { id: 'f2' }],
        },
      ],
      {
        selectedCollections: {
          C1: {},
          C2: {},
        },
        selectedFilters: {
          C1: { f2: 2 },
        },
      },
      { setDefaultValues: true },
      {
        selectedCollections: {
          C1: {},
        },
        selectedFilters: {
          C1: { f1: 1, f2: 2 },
        },
      },
    ],
    // Recursive structure tests
    // Instrument inside collection
    [
      [
        {
          ...createCollection('C1'),
          items: [createInstrument('I1')],
        },
      ],
      {
        selectedCollections: {
          C1: {
            I1: { type: 'instrument' },
            I2: { type: 'instrument' },
          },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {
            I1: { type: 'instrument' },
          },
        },
      },
    ],
    // Instrument inside group
    [
      [
        {
          ...createCollection('C1'),
          items: [
            {
              ...createGroup('G1', [createInstrument('I1')]),
            },
          ],
        },
      ],
      {
        selectedCollections: {
          C1: {
            G1: {
              type: 'group',
              I1: { type: 'instrument' },
            },
          },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {
            G1: {
              type: 'group',
              I1: { type: 'instrument' },
            },
          },
        },
      },
    ],
    // Product type inside instrument
    [
      [
        {
          ...createCollection('C1'),
          items: [
            {
              ...createInstrument('I1'),
              items: [createProductType('P1')],
            },
          ],
        },
      ],
      {
        selectedCollections: {
          C1: {
            I1: {
              type: 'instrument',
              P1: { type: 'productType' },
              P2: { type: 'productType' },
            },
          },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {
            I1: {
              type: 'instrument',
              P1: { type: 'productType' },
            },
          },
        },
      },
    ],
    // Product type inside instrument inside group
    [
      [
        {
          ...createCollection('C1'),
          items: [
            {
              ...createGroup('G1', [
                {
                  ...createInstrument('I1'),
                  items: [createProductType('P1')],
                },
              ]),
            },
          ],
        },
      ],
      {
        selectedCollections: {
          C1: {
            G1: {
              type: 'group',
              I1: {
                type: 'instrument',
                P1: { type: 'productType' },
              },
            },
          },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {
            G1: {
              type: 'group',
              I1: {
                type: 'instrument',
                P1: { type: 'productType' },
              },
            },
          },
        },
      },
    ],
    // Cloud cover values at different levels
    [
      [
        {
          ...createCollection('C1'),
          items: [
            {
              ...createInstrument('I1'),
              supportsCloudCover: true,
            },
          ],
        },
      ],
      {
        selectedCollections: {
          C1: {
            I1: { type: 'instrument' },
          },
        },
        maxCc: {
          C1: {
            I1: 75,
          },
        },
      },
      undefined,
      {
        selectedCollections: {
          C1: {
            I1: { type: 'instrument' },
          },
        },
        maxCc: {
          C1: {
            I1: 75,
          },
        },
      },
    ],
  ])('getCollectionFormInitialState %p %p %p', (formConfig, defaultState, options, expected) => {
    expect(getCollectionFormInitialState(formConfig, defaultState, options)).toStrictEqual(expected);
  });
});

describe('recursiveCollections nesting - complementaryDataGroup', () => {
  // Documents the real structure that caused MR !748's review to twice mistake Landsat
  // Mosaic for a top-level formConfig entry: it's nested one level inside the single
  // COMPLEMENTARY_DATA group node, not a sibling of `collections`' top-level entries.
  test('complementaryDataGroup is pushed as a single node into recursiveCollections, not spread', () => {
    const topLevelMatch = recursiveCollections.find((c) => c.id === complementaryDataGroup.id);
    expect(topLevelMatch).toBe(complementaryDataGroup);
  });

  test('Landsat Mosaic is nested inside complementaryDataGroup.items, not a top-level entry', () => {
    expect(recursiveCollections.find((c) => c.id === 'landsat_mosaic')).toBeUndefined();

    const landsatMosaic = complementaryDataGroup.items.find((item) => item.id === 'landsat_mosaic');
    expect(landsatMosaic).toBeDefined();
    expect(landsatMosaic.supportsStacSearch).toBe(true);
  });
});

describe('recursiveCollections nesting - Global Mosaics STAC config', () => {
  // Global Mosaics is three levels deep (collection -> instrument -> productType), unlike
  // Landsat Mosaic which is two. supportsStacSearch and collectionName sit on the instrument
  // nodes (one STAC collection each), while datasetId sits on the productType leaves.
  const globalMosaics = () => recursiveCollections.find((c) => c.id === ODataCollections.GLOBAL_MOSAICS.id);

  test('the top-level Global Mosaics node carries no collectionName', () => {
    // 'GLOBAL-MOSAICS' is the OData collection name, not a STAC collection ID. Leaving it on
    // the top-level node would make extractCollectionNames short-circuit to it and send an
    // unknown collection to the STAC API instead of drilling into the per-instrument names.
    expect(globalMosaics().collectionName).toBeUndefined();
  });

  test.each([
    ['S1Mosaics', STAC_COLLECTIONS.SENTINEL_1_GLOBAL_MOSAICS],
    ['S2Mosaics', STAC_COLLECTIONS.SENTINEL_2_GLOBAL_MOSAICS],
  ])('%s is STAC-enabled and maps to %s', (instrumentId, expectedCollectionName) => {
    const instrument = globalMosaics().items.find((item) => item.id === instrumentId);
    expect(instrument).toBeDefined();
    expect(instrument.supportsStacSearch).toBe(true);
    expect(instrument.collectionName).toBe(expectedCollectionName);
  });

  test.each([
    ['S1Mosaics', 'S1SAR_L3_IW_MCM', S1_MONTHLY_MOSAIC_IW],
    ['S1Mosaics', 'S1SAR_L3_DH_MCM', S1_MONTHLY_MOSAIC_DH],
    ['S2Mosaics', 'S2MSI_L3__MCQ', COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC],
  ])('%s product type %s carries datasetId %s', (instrumentId, productTypeId, expectedDatasetId) => {
    const instrument = globalMosaics().items.find((item) => item.id === instrumentId);
    const productType = instrument.items.find((item) => item.id === productTypeId);
    expect(productType).toBeDefined();
    expect(productType.datasetId).toBe(expectedDatasetId);
  });

  test('the STAC-era product type IDs replaced the OData contains() tokens', () => {
    // The OData query matched on substrings of the product Name ('_IW_mosaic_'); the STAC query
    // matches on the product:type property, whose real values are the S1SAR_L3_*_MCM codes.
    const s1ProductTypeIds = globalMosaics()
      .items.find((item) => item.id === 'S1Mosaics')
      .items.map((item) => item.id);
    expect(s1ProductTypeIds).toEqual(['S1SAR_L3_IW_MCM', 'S1SAR_L3_DH_MCM']);
  });
});

describe('recursiveCollections nesting - Sentinel-6 aux STAC config', () => {
  // Each aux product type lives in its own STAC collection, so the collection name sits on the
  // product type and the STAC-enabled instrument searches the union of them.
  const s6 = () => recursiveCollections.find((c) => c.id === ODataCollections.S6.id);
  const auxInstrument = () => s6().items.find((item) => item.id === 'S6AuxiliaryFiles');

  test('the top-level Sentinel-6 node carries no collectionName', () => {
    expect(s6().collectionName).toBeUndefined();
  });

  test('the aux instrument is STAC-enabled and names no collection of its own', () => {
    expect(auxInstrument().supportsStacSearch).toBe(true);
    expect(auxInstrument().collectionName).toBeUndefined();
  });

  test.each([
    ['AUX_COMB__', STAC_COLLECTIONS.SENTINEL_6_AUX_COMB],
    ['AUX_GNSSRD', STAC_COLLECTIONS.SENTINEL_6_AUX_GNSSRD],
    ['AUX_PROQUA', STAC_COLLECTIONS.SENTINEL_6_AUX_PROQUA],
    ['AX____MOED_AX', STAC_COLLECTIONS.SENTINEL_6_AUX_MOED],
    ['AX____POE__AX', STAC_COLLECTIONS.SENTINEL_6_AUX_POE],
    ['AX____ROE__AX', STAC_COLLECTIONS.SENTINEL_6_AUX_ROE],
  ])('product type %s maps to %s and has no geometry', (productTypeId, expectedCollectionName) => {
    const productType = auxInstrument().items.find((item) => item.id === productTypeId);
    expect(productType).toBeDefined();
    expect(productType.collectionName).toBe(expectedCollectionName);
    // The STAC payload builder drops the spatial filter only when every product type is marked
    // this way, since aux items are indexed with geometry: null.
    expect(productType.supportsGeometry).toBe(false);
  });

  test('the aux instrument has exactly the six aux product types', () => {
    expect(auxInstrument().items.map((item) => item.id)).toEqual([
      'AUX_COMB__',
      'AUX_GNSSRD',
      'AUX_PROQUA',
      'AX____MOED_AX',
      'AX____POE__AX',
      'AX____ROE__AX',
    ]);
  });
});

describe('recursiveCollections nesting - Sentinel-2 aux config', () => {
  const s2 = () => recursiveCollections.find((c) => c.id === ODataCollections.S2.id);
  const auxInstrument = () => s2().items.find((item) => item.id === 'S2AuxiliaryFiles');

  test('the aux instrument has the expected product types in order', () => {
    expect(auxInstrument().items.map((item) => item.id)).toEqual([
      'AUX_GNSSRD',
      'AUX_POEORB',
      'AUX_PROQUA',
      'AUX_UT1UTC',
      'GIP_ATMSAD',
      'GIP_CONVER',
      'GIP_DATATI',
      'GIP_G2PARA',
      'GIP_INTDET',
      'GIP_JP2KPA',
      'GIP_OLQCPA',
      'GIP_R2ABCA',
      'GIP_R2DEPI',
      'GIP_R2EQOG',
      'GIP_R2NOMO',
      'GIP_SPAMOD',
      'GIP_VIEDIR',
    ]);
  });

  test.each(['GIP_R2EQOG', 'GIP_VIEDIR'])('%s appears once and has no band-level entries', (id) => {
    const ids = auxInstrument().items.map((item) => item.id);
    expect(ids.filter((itemId) => itemId === id)).toHaveLength(1);
    expect(ids.filter((itemId) => /_B(0[1-9]|1[0-2]|8A)$/.test(itemId))).toEqual([]);
  });

  test('every aux product type has no geometry support', () => {
    auxInstrument().items.forEach((item) => {
      expect(item.supportsGeometry).toBe(false);
    });
  });

  test('the aux instrument has no collectionName and is not STAC-enabled', () => {
    expect(auxInstrument().collectionName).toBeUndefined();
    expect(auxInstrument().supportsStacSearch).toBeFalsy();
  });
});

describe('recursiveCollections nesting - CCM Thermal STAC config', () => {
  const ccmThermal = () => recursiveCollections.find((c) => c.id === ODataCollections.CCM_THERMAL.id);
  const mr = () => ccmThermal().items.find((item) => item.id === 'MR');

  afterEach(() => {
    hasRole.mockReset();
  });

  test('the top-level CCM Thermal node carries no collectionName', () => {
    expect(ccmThermal().collectionName).toBeUndefined();
  });

  test('is a collection without cloud cover support', () => {
    expect(ccmThermal().type).toBe('collection');
    expect(ccmThermal().supportsCloudCover).toBe(false);
  });

  test('the MR instrument is STAC-enabled and maps to the CCM Thermal LST MR collection', () => {
    expect(mr()).toBeDefined();
    expect(mr().supportsStacSearch).toBe(true);
    expect(mr().supportsInstrumentName).toBe(false);
    expect(mr().collectionName).toBe(STAC_COLLECTIONS.CCM_THERMAL_LST_MR);
    // pin the literal too: it has to match the id of the collection in the STAC catalogue
    expect(mr().collectionName).toBe('ccm-thermal-lst-mr');
  });

  test('MR exposes only IR1_LST_L2, linked to the MR Thermal LST visualization dataset', () => {
    expect(mr().items.map((item) => item.id)).toEqual(['IR1_LST_L2']);
    expect(mr().items[0].datasetId).toBe(CDSE_CCM_MR_THERMAL_LST_COLLECTION);
  });

  test('is hidden without the ororatech-ccm role', () => {
    hasRole.mockReturnValue(false);
    expect(checkFormElementAccess(ccmThermal(), { userToken: 'token' })).toBe(false);
    expect(
      getCollectionFormConfig(recursiveCollections, { userToken: 'token' }).find(
        (c) => c.id === ODataCollections.CCM_THERMAL.id,
      ),
    ).toBeUndefined();
  });

  test('is visible with the ororatech-ccm role', () => {
    hasRole.mockReturnValue(true);
    expect(checkFormElementAccess(ccmThermal(), { userToken: 'token' })).toBe(true);
    expect(
      getCollectionFormConfig(recursiveCollections, { userToken: 'token' }).find(
        (c) => c.id === ODataCollections.CCM_THERMAL.id,
      ),
    ).toBeDefined();
    expect(hasRole).toHaveBeenCalledWith('token', ACCESS_ROLES.ORORATECH_CCM);
    expect(ACCESS_ROLES.ORORATECH_CCM).toBe('ororatech-ccm');
  });

  test('passes a missing userToken (anonymous user) to the role gate, which hides the node', () => {
    hasRole.mockReturnValue(false);
    expect(checkFormElementAccess(ccmThermal(), {})).toBe(false);
    expect(hasRole).toHaveBeenCalledWith(undefined, ACCESS_ROLES.ORORATECH_CCM);
    expect(
      getCollectionFormConfig(recursiveCollections, {}).find((c) => c.id === ODataCollections.CCM_THERMAL.id),
    ).toBeUndefined();
  });
});

describe('recursiveCollections nesting - CCM Hyperspectral STAC config', () => {
  const ccmHyperspectral = () =>
    recursiveCollections.find((c) => c.id === ODataCollections.CCM_HYPERSPECTRAL.id);
  const hr = () => ccmHyperspectral().items.find((item) => item.id === 'HR');
  const vhr = () => ccmHyperspectral().items.find((item) => item.id === 'VHR');
  const findVisibleNode = (params) =>
    getCollectionFormConfig(recursiveCollections, params).find(
      (c) => c.id === ODataCollections.CCM_HYPERSPECTRAL.id,
    );

  afterEach(() => {
    hasRole.mockReset();
  });

  test('the top-level CCM Hyperspectral node carries no collectionName', () => {
    expect(ccmHyperspectral().collectionName).toBeUndefined();
    expect(ccmHyperspectral().label).toBe('CCM Hyperspectral');
  });

  test('is a collection without cloud cover support', () => {
    expect(ccmHyperspectral().type).toBe('collection');
    expect(ccmHyperspectral().supportsCloudCover).toBe(false);
  });

  test('is listed right after CCM Thermal', () => {
    const ids = recursiveCollections.map((c) => c.id);
    expect(ids.indexOf(ODataCollections.CCM_HYPERSPECTRAL.id)).toBe(
      ids.indexOf(ODataCollections.CCM_THERMAL.id) + 1,
    );
  });

  test('the HR instrument is STAC-enabled and maps to the CCM Hyperspectral REF HR collection', () => {
    expect(hr()).toBeDefined();
    expect(hr().supportsStacSearch).toBe(true);
    expect(hr().supportsInstrumentName).toBe(false);
    expect(hr().collectionName).toBe(STAC_COLLECTIONS.CCM_HYPERSPECTRAL_REF_HR);
    // pin the literal too: it has to match the id of the collection in the STAC catalogue
    expect(hr().collectionName).toBe('ccm-hyperspectral-ref-hr');
  });

  test('HR exposes HSI_SCA_L2 and HSI_SCA_L1, in that order', () => {
    expect(hr().items.map((item) => item.id)).toEqual(['HSI_SCA_L2', 'HSI_SCA_L1']);
  });

  test('HR HSI_SCA_L2 is labelled L2A and linked to the HR Hyperspectral Hyperfield dataset', () => {
    expect(hr().items[0].label).toBe('L2A');
    expect(hr().items[0].datasetId).toBe(CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION);
  });

  test('HR HSI_SCA_L1 is labelled L1C and visualized from the HR Hyperspectral Hyperfield dataset', () => {
    expect(hr().items[1].label).toBe('L1C');
    expect(hr().items[1].datasetId).toBe(CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION);
  });

  test('lists the HR and VHR instruments, in that order', () => {
    expect(ccmHyperspectral().items.map((item) => item.id)).toEqual(['HR', 'VHR']);
  });

  test('the VHR instrument is STAC-enabled and maps to the CCM Hyperspectral REF VHR collection', () => {
    expect(vhr()).toBeDefined();
    expect(vhr().label).toBe('VHR');
    expect(vhr().supportsStacSearch).toBe(true);
    expect(vhr().supportsInstrumentName).toBe(false);
    expect(vhr().collectionName).toBe(STAC_COLLECTIONS.CCM_HYPERSPECTRAL_REF_VHR);
    // pin the literal too: it has to match the id of the collection in the STAC catalogue
    expect(vhr().collectionName).toBe('ccm-hyperspectral-ref-vhr');
  });

  test('VHR exposes only HSI_SCA_L2, labelled L2, linked to the HR Hyperspectral Airborne dataset', () => {
    expect(vhr().items.map((item) => item.id)).toEqual(['HSI_SCA_L2']);
    expect(vhr().items[0].label).toBe('L2');
    expect(vhr().items[0].datasetId).toBe(CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION);
  });

  test('is hidden without the kuvaspace-ccm role', () => {
    hasRole.mockReturnValue(false);
    expect(checkFormElementAccess(ccmHyperspectral(), { userToken: 'token' })).toBe(false);
    expect(findVisibleNode({ userToken: 'token' })).toBeUndefined();
  });

  test('is visible with the kuvaspace-ccm role', () => {
    hasRole.mockImplementation((_token, role) => role === ACCESS_ROLES.KUVASPACE_CCM);
    expect(checkFormElementAccess(ccmHyperspectral(), { userToken: 'token' })).toBe(true);
    expect(findVisibleNode({ userToken: 'token' })).toBeDefined();
    expect(hasRole).toHaveBeenCalledWith('token', ACCESS_ROLES.KUVASPACE_CCM);
    expect(ACCESS_ROLES.KUVASPACE_CCM).toBe('kuvaspace-ccm');
  });

  test('is not unlocked by the ororatech-ccm role', () => {
    hasRole.mockImplementation((_token, role) => role === ACCESS_ROLES.ORORATECH_CCM);
    expect(findVisibleNode({ userToken: 'token' })).toBeUndefined();
  });

  test('passes a missing userToken (anonymous user) to the role gate, which hides the node', () => {
    hasRole.mockReturnValue(false);
    expect(checkFormElementAccess(ccmHyperspectral(), {})).toBe(false);
    expect(hasRole).toHaveBeenCalledWith(undefined, ACCESS_ROLES.KUVASPACE_CCM);
    expect(findVisibleNode({})).toBeUndefined();
  });
});

describe('S3 commissioning product types (#1294) — s3c-commissioning gating', () => {
  const s3Collection = () => recursiveCollections.find((c) => c.id === ODataCollections.S3.id);
  const findInstrument = (id) => s3Collection().items.find((item) => item.id === id);
  const findProductType = (instrumentId, productTypeId) =>
    findInstrument(instrumentId).items.find((item) => item.id === productTypeId);

  afterEach(() => {
    hasRole.mockReset();
  });

  test.each([
    ['OLCI', 'OL_0_EFR___'],
    ['OLCI', 'OL_0_CR0___'],
    ['OLCI', 'OL_0_CR1___'],
    ['OLCI', 'OL_1_RAC___'],
    ['OLCI', 'OL_1_SPC___'],
    ['SRAL', 'SR_0_SRA___'],
    ['SRAL', 'SR_0_CAL___'],
    ['SRAL', 'SR_1_CAL___'],
    ['SRAL', 'SR_1_LAN_RD'],
    ['SLSTR', 'SL_0_SLT___'],
    ['SYNERGY', 'SY_1_MISR__'],
    ['SYNERGY', 'SY_2_VGK___'],
  ])('%s product type %s is gated on EXPERT_ROLES.S3C_COMMISSIONING', (instrumentId, productTypeId) => {
    const productType = findProductType(instrumentId, productTypeId);
    expect(productType).toBeDefined();

    hasRole.mockReturnValue(false);
    expect(checkFormElementAccess(productType, { userToken: 'token' })).toBe(false);

    hasRole.mockReturnValue(true);
    expect(checkFormElementAccess(productType, { userToken: 'token' })).toBe(true);
    expect(hasRole).toHaveBeenCalledWith('token', EXPERT_ROLES.S3C_COMMISSIONING);
  });

  test.each([
    ['OLCI', 'OL_1_EFR___'],
    ['SRAL', 'SR_1_SRA___'],
    ['SLSTR', 'SL_1_RBT___'],
    ['SYNERGY', 'SY_2_SYN___'],
  ])('sibling pre-existing product type %s/%s stays ungated', (instrumentId, productTypeId) => {
    const productType = findProductType(instrumentId, productTypeId);
    expect(productType).toBeDefined();

    hasRole.mockReturnValue(false);
    expect(checkFormElementAccess(productType, { userToken: 'token' })).toBe(true);
  });

  test('new MWR instrument and its product types are gated at the instrument level', () => {
    const mwr = findInstrument('MWR');
    expect(mwr).toBeDefined();
    expect(mwr.items.map((item) => item.id)).toEqual(['MW_0_MWR___', 'MW_1_CAL___', 'MW_1_MWR___']);

    hasRole.mockReturnValue(false);
    expect(checkFormElementAccess(mwr, { userToken: 'token' })).toBe(false);
    expect(getCollectionFormConfig([mwr], { userToken: 'token' })).toEqual([]);

    hasRole.mockReturnValue(true);
    expect(checkFormElementAccess(mwr, { userToken: 'token' })).toBe(true);
    expect(getCollectionFormConfig([mwr], { userToken: 'token' })).toEqual(
      expect.arrayContaining([expect.objectContaining({ id: 'MWR' })]),
    );
    expect(hasRole).toHaveBeenCalledWith('token', EXPERT_ROLES.S3C_COMMISSIONING);
  });

  test('MWR product types carry no hasAccess of their own — gating lives on the instrument', () => {
    const mwr = findInstrument('MWR');
    mwr.items.forEach((productType) => {
      expect(productType.hasAccess).toBeUndefined();
    });
  });
});

describe('recursiveCollections nesting - CLMS Water Extent (#1323)', () => {
  const HRWL_ID = 'clms_wsi_high-resolution-water-layer_europe_laea_10m_3yearly_v1';
  const WCD_ID = 'clms_wsi_water-cover-duration_europe_utm_10m_yearly_v1';
  const waterExtent = () => findInstrumentConfigById('WATER_EXTENT');

  test('lists High Resolution Water Layer before Water Cover Duration', () => {
    const ids = waterExtent().items.map((item) => item.id);
    expect(ids).toContain(HRWL_ID);
    expect(ids).toContain(WCD_ID);
    expect(ids.indexOf(HRWL_ID)).toBeLessThan(ids.indexOf(WCD_ID));
  });

  test('High Resolution Water Layer filters on the shared dataset alias, not a single datasetIdentifier', () => {
    const hrwl = waterExtent().items.find((item) => item.id === HRWL_ID);
    expect(hrwl.type).toBe('productType');
    expect(hrwl.customFilterExpression).toBe(
      `(${FilterElement.Attribute(
        ODataAttributes.datasetAlias,
        ODataFilterOperator.eq,
        'clms_wsi_high-resolution-water-layer',
      )})`,
    );
  });
});

describe('recursiveCollections nesting - CLMS Soil Water Index (#1324)', () => {
  const V3_ID = 'swi-timeseries_global_12.5km_daily_v3';
  const V4_ID = 'swi-timeseries_global_12.5km_daily_v4';
  const soilWaterIndex = () => findInstrumentConfigById('SOIL_WATER_INDEX');

  test('lists the V3 time series before the V4 time series', () => {
    const ids = soilWaterIndex().items.map((item) => item.id);
    expect(ids).toContain(V3_ID);
    expect(ids).toContain(V4_ID);
    expect(ids.indexOf(V3_ID)).toBeLessThan(ids.indexOf(V4_ID));
  });

  test('V4 time series filters on its own datasetIdentifier', () => {
    const v4 = soilWaterIndex().items.find((item) => item.id === V4_ID);
    expect(v4.type).toBe('productType');
    expect(v4.customFilterExpression).toBe(
      `(${FilterElement.Attribute(
        ODataAttributes.datasetIdentifier,
        ODataFilterOperator.eq,
        'swi-timeseries_global_12.5km_daily_v4',
      )})`,
    );
  });

  test.each([
    [V3_ID, STAC_COLLECTIONS.CLMS_SWI_TIMESERIES_GLOBAL_12_5KM_DAILY_V3],
    [V4_ID, STAC_COLLECTIONS.CLMS_SWI_TIMESERIES_GLOBAL_12_5KM_DAILY_V4],
  ])('%s is searched through its own STAC collection', (id, collectionName) => {
    const productType = soilWaterIndex().items.find((item) => item.id === id);
    expect(productType.supportsStacSearch).toBe(true);
    expect(productType.collectionName).toBe(collectionName);
  });

  test('the Soil Water Index instrument itself stays on OData', () => {
    expect(soilWaterIndex().supportsStacSearch).toBeUndefined();
  });

  test('V4 time series carries no hasAccess of its own — gating lives on the instrument', () => {
    const v4 = soilWaterIndex().items.find((item) => item.id === V4_ID);
    expect(v4.hasAccess).toBeUndefined();
  });
});
