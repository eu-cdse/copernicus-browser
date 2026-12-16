// Importing dataSourceHandlers first avoids the DataSourceHandler.js <-> Sentinel1DataSourceHandler.jsx
// circular-import ordering issue (see AbstractBYOCDataSourceHandler.test.js).
import './dataSourceHandlers';
import CCMDataSourceHandler from './CCMDataSourceHandler';
import {
  CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
  CDSE_CCM_HR_LANDCOVER_COLLECTION,
  CCM_KUVASPACE_COLLECTIONS,
  CCM_KUVASPACE_THEME_NAMES,
} from './dataSourceConstants';

describe('CCMDataSourceHandler - HR Landcover', () => {
  const handler = new CCMDataSourceHandler();

  it('defines bands, so layers of the instance can load', () => {
    const bands = handler.getBands(CDSE_CCM_HR_LANDCOVER_COLLECTION);
    expect(bands).toHaveLength(1);
    expect(bands?.[0].name).toBe('land_cover');
  });

  it('does not support custom layers for the class raster', () => {
    expect(handler.supportsCustomLayer(CDSE_CCM_HR_LANDCOVER_COLLECTION)).toBe(false);
  });

  it('keeps custom layers for other CCM collections', () => {
    expect(handler.supportsCustomLayer(CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION)).toBe(true);
  });

  it('declares the class band as UINT8, so raw integer downloads are not rescaled', () => {
    expect(handler.getBands(CDSE_CCM_HR_LANDCOVER_COLLECTION)?.[0].sampleType).toBe('UINT8');
  });

  it('hides "Find products" while the collection has no search mapping', () => {
    expect(handler.supportsFindProductsForCurrentView(CDSE_CCM_HR_LANDCOVER_COLLECTION)).toBe(false);
    expect(handler.supportsFindProductsForCurrentView(CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION)).toBe(
      true,
    );
  });

  it('is gated together with the kuvaspace-ccm collections', () => {
    expect(CCM_KUVASPACE_COLLECTIONS).toContain(CDSE_CCM_HR_LANDCOVER_COLLECTION);
    expect(CCM_KUVASPACE_THEME_NAMES).toContain('CCM HR Landcover');
  });
});
