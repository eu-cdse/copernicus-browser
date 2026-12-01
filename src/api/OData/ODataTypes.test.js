import { ODataProductFileExtension, ODataProductTypeExtension } from './ODataTypes';

const S2_AUX_PRODUCT_TYPES = [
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
  'GIP_R2NOMO',
  'GIP_SPAMOD',
];
const BANDS = ['B01', 'B02', 'B03', 'B04', 'B05', 'B06', 'B07', 'B08', 'B8A', 'B09', 'B10', 'B11', 'B12'];
const BAND_LEVEL_KEYS = ['GIP_R2EQOG', 'GIP_VIEDIR'].flatMap((group) =>
  BANDS.map((band) => `${group}_${band}`),
);

describe('ODataProductTypeExtension - Sentinel-2 auxiliary products', () => {
  test.each(S2_AUX_PRODUCT_TYPES)('%s is downloaded as TGZ', (productType) => {
    expect(ODataProductTypeExtension[productType]).toBe(ODataProductFileExtension.TGZ);
  });

  test('maps exactly the 26 GIP_R2EQOG / GIP_VIEDIR band-level keys', () => {
    const mappedBandKeys = Object.keys(ODataProductTypeExtension).filter((key) =>
      /^GIP_(R2EQOG|VIEDIR)_/.test(key),
    );
    expect(mappedBandKeys).toHaveLength(26);
    expect(mappedBandKeys.sort()).toEqual([...BAND_LEVEL_KEYS].sort());
  });

  test.each(BAND_LEVEL_KEYS)('band-level key %s is downloaded as TGZ', (productType) => {
    expect(ODataProductTypeExtension[productType]).toBe(ODataProductFileExtension.TGZ);
  });

  test('AUX_GNSSRD stays TGZ', () => {
    expect(ODataProductTypeExtension.AUX_GNSSRD).toBe(ODataProductFileExtension.TGZ);
  });

  test('product types without an override are not mapped (default to zip)', () => {
    expect(ODataProductTypeExtension.GIP_UNKNOWN).toBeUndefined();
  });
});
