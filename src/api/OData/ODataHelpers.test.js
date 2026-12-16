import moment from 'moment';
import * as wellknown from 'wellknown';
import bboxPolygon from '@turf/bbox-polygon';

import { getFixedSizeBBoxBounds, getPolygonDefect } from '../../utils/geojson.utils';

import oDataHelpers, {
  SUPPORTED_PROPERTIES,
  checkAllInstrumentsInCollectionSupport,
  checkAllProductsInCollectionSupport,
  checkAllProductsInInstrumentSupport,
  checkInstrumentSupports,
  checkProductTypeSupports,
  findCollectionConfigById,
  findInstrumentConfigById,
  findProductTypeConfigById,
  getDatasetIdFromProductType,
  getODataCollectionInfoFromDatasetId,
  roundGeometryValues,
  countGeometryRepetitions,
  calculateMaxGeometryChars,
} from './ODataHelpers';
import {
  createBiogeophysicalCloudCoverFilter,
  createBiogeophysicalProjectionGridFilter,
} from '../../Tools/VisualizationPanel/CollectionSelection/AdvancedSearch/filters/AdditionalFilters.utils';
import { ODataCollections } from './ODataTypes';
import {
  CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION,
  CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
  CDSE_CCM_HR_LANDCOVER_COLLECTION,
  CDSE_CCM_MR_THERMAL_LST_COLLECTION,
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_UA_LCU_2018_VECTOR,
  COPERNICUS_CLMS_UA_LCU_2021_VECTOR,
  COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR,
  COPERNICUS_CLMS_UA_STL_2021_VECTOR,
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1,
  COPERNICUS_CLMS_DLT_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1,
  COPERNICUS_CLMS_CPSCE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
  COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_WATER_COVER_DURATION_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1,
  COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
  COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1,
  S1_MONTHLY_MOSAIC_IW,
  S1_MONTHLY_MOSAIC_DH,
  COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
  S3OLCI_CDAS,
  S3SLSTR_CDAS,
  S3SLSTRL2_CDAS,
  S3OLCIL2_LAND,
  S3OLCIL2_WATER,
  S3SYNERGY_L2_V10,
  S3SYNERGY_L2_SYN,
  S3SYNERGY_L2_VG1,
  COPERNICUS_CLMS_LSP_300M_YEARLY_V1,
  COPERNICUS_CLMS_LSP_300M_YEARLY_V2,
  COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1,
  COPERNICUS_CLMS_VPP_VPP_QFLAG_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1,
} from '../../Tools/SearchPanel/dataSourceHandlers/dataSourceConstants';
import { getSTACConfigForDatasetId } from '../../Tools/VisualizationPanel/CollectionSelection/AdvancedSearch/collectionFormConfig.utils';
import { recursiveCollections } from '../../Tools/VisualizationPanel/CollectionSelection/AdvancedSearch/collectionFormConfig';
import {
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS,
} from '../../Tools/SearchPanel/dataSourceHandlers/CLMSVLCCSpecificConst';
import { getDataSourceHandler } from '../../Tools/SearchPanel/dataSourceHandlers/dataSourceHandlers';

jest.mock('../../Tools/SearchPanel/dataSourceHandlers/dataSourceHandlers', () => ({
  getDataSourceHandler: jest.fn(() => ({})),
}));

describe('findCollectionConfigById', () => {
  test('S1', () => {
    const collection = findCollectionConfigById('S1');
    expect(collection.id).toEqual('S1');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });

  test('S2', () => {
    const collection = findCollectionConfigById('S2');
    expect(collection.id).toEqual('S2');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });

  test('S3', () => {
    const collection = findCollectionConfigById('S3');
    expect(collection.id).toEqual('S3');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });

  test('OPTICAL', () => {
    const collection = findCollectionConfigById('OPTICAL');
    expect(collection.id).toEqual('OPTICAL');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });

  test('DEM', () => {
    const collection = findCollectionConfigById('DEM');
    expect(collection.id).toEqual('DEM');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });

  test('CCM_SAR', () => {
    const collection = findCollectionConfigById('CCM_SAR');
    expect(collection.id).toEqual('CCM_SAR');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });

  test('LANDSAT-8', () => {
    const collection = findCollectionConfigById('LANDSAT-8');
    expect(collection.id).toEqual('LANDSAT-8');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });

  test('LANDSAT-9', () => {
    const collection = findCollectionConfigById('LANDSAT-9');
    expect(collection.id).toEqual('LANDSAT-9');
    expect(collection.type).toEqual('collection');
    expect(collection.items).toBeDefined();
    expect(collection.items.length).toBeGreaterThan(0);
  });
});

describe('findInstrumentConfigById', () => {
  test('SAR', () => {
    const instrument = findInstrumentConfigById('SAR');
    expect(instrument.id).toEqual('SAR');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('MSI', () => {
    const instrument = findInstrumentConfigById('MSI');
    expect(instrument.id).toEqual('MSI');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('VHR Europe', () => {
    const instrument = findInstrumentConfigById('VHR_EUROPE');
    expect(instrument.id).toEqual('VHR_EUROPE');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('VHR AGRI Campaign', () => {
    const instrument = findInstrumentConfigById('VHR_AGRI_CAMPAIGN');
    expect(instrument.id).toEqual('VHR_AGRI_CAMPAIGN');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('VHR Urban Atlas', () => {
    const instrument = findInstrumentConfigById('VHR_URBAN_ATLAS');
    expect(instrument.id).toEqual('VHR_URBAN_ATLAS');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('HR-MR', () => {
    const instrument = findInstrumentConfigById('HR-MR');
    expect(instrument.id).toEqual('HR-MR');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('OLI_TIRS', () => {
    const instrument = findInstrumentConfigById('OLI_TIRS');
    expect(instrument.id).toEqual('OLI_TIRS');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('OLI', () => {
    const instrument = findInstrumentConfigById('OLI');
    expect(instrument.id).toEqual('OLI');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });

  test('TIRS', () => {
    const instrument = findInstrumentConfigById('TIRS');
    expect(instrument.id).toEqual('TIRS');
    expect(instrument.type).toEqual('instrument');
    expect(instrument.items).toBeDefined();
    expect(instrument.items.length).toBeGreaterThan(0);
  });
});

describe('findProductTypeConfigById', () => {
  test('GRD', () => {
    const productType = findProductTypeConfigById('GRD');
    expect(productType.id).toEqual('GRD');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test.each(['GIP_R2EQOG', 'GIP_VIEDIR'])('S2 aux %s', (id) => {
    const productType = findProductTypeConfigById(id);
    expect(productType.id).toEqual(id);
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('RAW', () => {
    const productType = findProductTypeConfigById('RAW');
    expect(productType.id).toEqual('RAW');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('L1B_RA_BD1', () => {
    const productType = findProductTypeConfigById('L1B_RA_BD1');
    expect(productType.id).toEqual('L1B_RA_BD1');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('L1B_IR_SIR', () => {
    const productType = findProductTypeConfigById('L1B_IR_SIR');
    expect(productType.id).toEqual('L1B_IR_SIR');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('SR_2_LAN___', () => {
    const productType = findProductTypeConfigById('SR_2_LAN___');
    expect(productType.id).toEqual('SR_2_LAN___');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('DAP_MG2b_01', () => {
    const productType = findProductTypeConfigById('DAP_MG2b_01');
    expect(productType.id).toEqual('DAP_MG2b_01');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('VHR_IMAGE_2018', () => {
    const productType = findProductTypeConfigById('VHR_IMAGE_2018');
    expect(productType.id).toEqual('VHR_IMAGE_2018');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('VHR_IMAGE_2021', () => {
    const productType = findProductTypeConfigById('VHR_IMAGE_2021');
    expect(productType.id).toEqual('VHR_IMAGE_2021');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });
  test('VHR_IMAGE_2024', () => {
    const productType = findProductTypeConfigById('VHR_IMAGE_2024');
    expect(productType.id).toEqual('VHR_IMAGE_2024');
    expect(productType.label).toBeDefined();
  });

  test('DG_AGRI_2026', () => {
    const productType = findProductTypeConfigById('DG_AGRI_2026');
    expect(productType.id).toEqual('DG_AGRI_2026');
    expect(productType.label).toBeDefined();
  });

  test('DAP_MG2-3_01', () => {
    const productType = findProductTypeConfigById('DAP_MG2-3_01');
    expect(productType.id).toEqual('DAP_MG2-3_01');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('DWH_MG2_CORE_01', () => {
    const productType = findProductTypeConfigById('DWH_MG2_CORE_01');
    expect(productType.id).toEqual('DWH_MG2_CORE_01');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('HR_IMAGE_2015', () => {
    const productType = findProductTypeConfigById('HR_IMAGE_2015');
    expect(productType.id).toEqual('HR_IMAGE_2015');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('EUR_HR2_MULTITEMP', () => {
    const productType = findProductTypeConfigById('EUR_HR2_MULTITEMP');
    expect(productType.id).toEqual('EUR_HR2_MULTITEMP');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('MR_IMAGE_2015', () => {
    const productType = findProductTypeConfigById('MR_IMAGE_2015');
    expect(productType.id).toEqual('MR_IMAGE_2015');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('DWH_MG2-3_CORE_08', () => {
    const productType = findProductTypeConfigById('DWH_MG2-3_CORE_08');
    expect(productType.id).toEqual('DWH_MG2-3_CORE_08');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test('DWH_MG1_CORE_11', () => {
    const productType = findProductTypeConfigById('DWH_MG1_CORE_11');
    expect(productType.id).toEqual('DWH_MG1_CORE_11');
    expect(productType.type).toEqual('productType');
    expect(productType.label).toBeDefined();
  });

  test.each([
    ['COP-DEM_EEA-10-DGED'],
    ['COP-DEM_EEA-10-INSP'],
    ['COP-DEM_GLO-30-DGED'],
    ['COP-DEM_GLO-30-DTED'],
    ['COP-DEM_GLO-90-DGED'],
    ['COP-DEM_GLO-90-DTED'],
  ])('Dem %p', (id) => {
    const productType = findProductTypeConfigById(id);
    expect(productType.id).toEqual(id);
    expect(productType.label).toBeDefined();
  });

  test.each([['L1TP'], ['L1GT']])('Landsat-8/9 %p', (id) => {
    const productType = findProductTypeConfigById(id);
    expect(productType.id).toEqual(id);
    expect(productType.label).toBeDefined();
  });
});

describe('checkInstrumentSupports', () => {
  test('SAR InstrumentName', () => {
    const sg = checkInstrumentSupports('SAR', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeTruthy();
  });

  test('MSI InstrumentName', () => {
    const sg = checkInstrumentSupports('MSI', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeTruthy();
  });

  test('OLI_TIRS InstrumentName', () => {
    const sg = checkInstrumentSupports('OLI_TIRS', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeTruthy();
  });

  test('OLI InstrumentName', () => {
    const sg = checkInstrumentSupports('OLI', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeTruthy();
  });

  test('TIRS InstrumentName', () => {
    const sg = checkInstrumentSupports('TIRS', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeTruthy();
  });

  test('TROPOMI InstrumentName', () => {
    const sg = checkInstrumentSupports('TROPOMI', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeTruthy();
  });

  test('VHR Europe InstrumentName', () => {
    const sg = checkInstrumentSupports('VHR_EUROPE', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('VHR Urban Atlas InstrumentName', () => {
    const sg = checkInstrumentSupports('VHR_URBAN_ATLAS', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('HR Europe InstrumentName', () => {
    const sg = checkInstrumentSupports('HR_EUROPE', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('MR Europe InstrumentName', () => {
    const sg = checkInstrumentSupports('MR_EUROPE', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('HR-MR InstrumentName', () => {
    const sg = checkInstrumentSupports('HR-MR', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test.each([
    ['S1AuxiliaryFiles', SUPPORTED_PROPERTIES.InstrumentName],
    ['S2AuxiliaryFiles', SUPPORTED_PROPERTIES.InstrumentName],
    ['S3AuxiliaryFiles', SUPPORTED_PROPERTIES.InstrumentName],
    ['S5PAuxiliaryFiles', SUPPORTED_PROPERTIES.InstrumentName],
  ])('AuxiliaryFiles InstrumentName %p', (instrumentName, supportedProperty) => {
    const sg = checkInstrumentSupports(instrumentName, supportedProperty);
    expect(sg).toBeFalsy();
  });
});

describe('check customFilterQueryByDatasetFull supports', () => {
  test.each([
    ['COP-DEM_EEA-10-DGED'],
    ['COP-DEM_EEA-10-INSP'],
    ['COP-DEM_GLO-30-DGED'],
    ['COP-DEM_GLO-30-DTED'],
    ['COP-DEM_GLO-90-DGED'],
    ['COP-DEM_GLO-90-DTED'],
  ])('Dem %p', (id) => {
    const { customFilterQueryByDatasetFull } = findProductTypeConfigById(id);
    expect(customFilterQueryByDatasetFull).toBeTruthy();
  });
});

describe('checkAllInstrumentsInCollectionSupport', () => {
  test('S2 InstrumentName', () => {
    const sg = checkAllInstrumentsInCollectionSupport('S2', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('S5P InstrumentName', () => {
    const sg = checkAllInstrumentsInCollectionSupport('S5P', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('OPTICAL InstrumentName', () => {
    const sg = checkAllInstrumentsInCollectionSupport('OPTICAL', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('DEM InstrumentName', () => {
    const sg = checkAllInstrumentsInCollectionSupport('DEM', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });

  test('CCM_SAR InstrumentName', () => {
    const sg = checkAllInstrumentsInCollectionSupport('CCM_SAR', SUPPORTED_PROPERTIES.InstrumentName);
    expect(sg).toBeFalsy();
  });
});

describe('checkProductsSupport ', () => {
  test.each([
    'DAP_MG2b_01',
    'VHR1-2_Urban_Atlas_2012',
    'DWH_MG2b_CORE_03',
    'VHR_IMAGE_2015',
    'VHR_IMAGE_2018',
    'VHR_IMAGE_2021',
    'VHR_IMAGE_2024',
    'DG_AGRI_2026',
    'DAP_MG2-3_01',
    'DWH_MG2_CORE_01',
    'HR_IMAGE_2015',
    'EUR_HR2_MULTITEMP',
    'MR_IMAGE_2015',
    'DWH_MG2-3_CORE_08',
    'DWH_MG1_CORE_11',
  ])(`customFilterQueryByDatasetFull`, (id) => {
    const { customFilterQueryByDatasetFull } = findProductTypeConfigById(id);
    expect(customFilterQueryByDatasetFull).toBeTruthy();
  });
});

describe('checkProductTypeSupports', () => {
  test('GRD Geometry', () => {
    const sg = checkProductTypeSupports('GRD', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('RAW Geometry', () => {
    const sg = checkProductTypeSupports('RAW', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('DAP_MG2b_01 Geometry', () => {
    const sg = checkProductTypeSupports('DAP_MG2b_01', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('VHR_IMAGE_2018 Geometry', () => {
    const sg = checkProductTypeSupports('VHR_IMAGE_2018', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('VHR_IMAGE_2021 Geometry', () => {
    const sg = checkProductTypeSupports('VHR_IMAGE_2021', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });
  test('VHR_IMAGE_2024 Geometry', () => {
    const sg = checkProductTypeSupports('VHR_IMAGE_2024', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('DAP_MG2-3_01 Geometry', () => {
    const sg = checkProductTypeSupports('DAP_MG2-3_01', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('DWH_MG2_CORE_01 Geometry', () => {
    const sg = checkProductTypeSupports('DWH_MG2_CORE_01', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('HR_IMAGE_2015 Geometry', () => {
    const sg = checkProductTypeSupports('HR_IMAGE_2015', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('EUR_HR2_MULTITEMP Geometry', () => {
    const sg = checkProductTypeSupports('EUR_HR2_MULTITEMP', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('MR_IMAGE_2015 Geometry', () => {
    const sg = checkProductTypeSupports('MR_IMAGE_2015', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('DWH_MG2-3_CORE_08 Geometry', () => {
    const sg = checkProductTypeSupports('DWH_MG2-3_CORE_08', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('DWH_MG1_CORE_11 Geometry', () => {
    const sg = checkProductTypeSupports('DWH_MG1_CORE_11', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('L1B_IR_SIR Geometry', () => {
    const sg = checkProductTypeSupports('L1B_IR_SIR', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeFalsy();
  });

  test('AUX_CTMANA Geometry', () => {
    const sg = checkProductTypeSupports('AUX_CTMANA', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeFalsy();
  });
});

describe('checkAllProductsInInstrumentSupport', () => {
  test('SAR Geometry', () => {
    const sg = checkAllProductsInInstrumentSupport('SAR', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('TROPOMI Geometry', () => {
    const sg = checkAllProductsInInstrumentSupport('TROPOMI', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeFalsy();
  });

  test('VHR Europe Geometry', () => {
    const sg = checkAllProductsInInstrumentSupport('VHR_EUROPE', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('VHR Urban Atlas Geometry', () => {
    const sg = checkAllProductsInInstrumentSupport('VHR_URBAN_ATLAS', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('HR Europe Geometry', () => {
    const sg = checkAllProductsInInstrumentSupport('HR_EUROPE', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('MR Europe Geometry', () => {
    const sg = checkAllProductsInInstrumentSupport('MR_EUROPE', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('HR-MR Geometry', () => {
    const sg = checkAllProductsInInstrumentSupport('HR-MR', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });
});

describe('checkAllProductsInCollectionSupport', () => {
  test('S2 Geometry', () => {
    const sg = checkAllProductsInCollectionSupport('S2', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeFalsy();
  });

  test('S5P Geometry', () => {
    const sg = checkAllProductsInCollectionSupport('S5P', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeFalsy();
  });

  test('OPTICAL Geometry', () => {
    const sg = checkAllProductsInCollectionSupport('OPTICAL', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('Dem Geometry', () => {
    const sg = checkAllProductsInCollectionSupport('DEM', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });

  test('CCM_SAR Geometry', () => {
    const sg = checkAllProductsInCollectionSupport('CCM_SAR', SUPPORTED_PROPERTIES.Geometry);
    expect(sg).toBeTruthy();
  });
});

describe('roundGeometryValues', () => {
  const geometry = {
    type: 'Polygon',
    coordinates: [
      [
        [44.6923828125, 35.40696093270201],
        [53.36059570312501, 35.40696093270201],
        [53.36059570312501, 45.87471224890479],
        [44.6923828125, 45.87471224890479],
        [44.6923828125, 35.40696093270201],
      ],
    ],
  };

  const geometry2 = {
    type: 'Polygon',
    coordinates: [
      [
        [44.692, 35.407],
        [53.361, 35.407],
        [53.361, 45.875],
        [44.692, 45.875],
        [44.692, 35.407],
      ],
    ],
  };

  test('roundGeometryValues', () => {
    const roundedGeometry = roundGeometryValues(geometry);
    expect(roundedGeometry).toEqual(geometry2);
  });

  test('does not collapse the fixed-size POI bbox into duplicate points (#1240)', () => {
    const poiGeometry = bboxPolygon(getFixedSizeBBoxBounds(45.9, 9.5)).geometry;
    const roundedGeometry = roundGeometryValues(poiGeometry);

    expect(getPolygonDefect(roundedGeometry)).toBeNull();
  });
});

describe('createAdvancedSearchQuery - contains name', () => {
  const params = {
    fromTime: moment.utc('2023-06-29T00:00:00.000Z').toDate().toISOString(),
    toTime: moment.utc('2023-06-29T23:59:59.999Z').toDate().toISOString(),
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [1, 1],
          [1, 2],
          [2, 2],
          [2, 1],
          [1, 1],
        ],
      ],
    },
  };

  test('productType attribute filter is set correctly for S1 GRD', () => {
    const collectionS1 = { id: 'S1', instruments: [{ id: 'SAR', productTypes: [{ id: 'GRD' }] }] };

    const oqb = oDataHelpers.createAdvancedSearchQuery({ ...params, collections: [collectionS1] });
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `att/Name eq 'productType' and att/OData.CSC.StringAttribute/Value eq 'GRD'`,
    );
    expect(filter.value).not.toContain(`contains(Name,'GRD')`);
    expect(filter.value).not.toContain(`contains(Name,'_COG')`);
  });

  test('productType attribute filter is set correctly for S1 GRD-COG', () => {
    const collectionS1 = { id: 'S1', instruments: [{ id: 'SAR', productTypes: [{ id: 'GRD-COG' }] }] };

    const oqb = oDataHelpers.createAdvancedSearchQuery({ ...params, collections: [collectionS1] });
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `att/Name eq 'productType' and att/OData.CSC.StringAttribute/Value eq 'GRD-COG'`,
    );
    expect(filter.value).not.toContain(`contains(Name,'GRD')`);
    expect(filter.value).not.toContain(`contains(Name,'_COG')`);
  });

  test('productType attribute filter is set correctly for S1 SLC', () => {
    const collectionS1 = { id: 'S1', instruments: [{ id: 'SAR', productTypes: [{ id: 'SLC' }] }] };

    const oqb = oDataHelpers.createAdvancedSearchQuery({ ...params, collections: [collectionS1] });
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `att/Name eq 'productType' and att/OData.CSC.StringAttribute/Value eq 'SLC'`,
    );
    expect(filter.value).not.toContain(`contains(Name,'SLC')`);
  });

  test('productType attribute filter is set correctly for S1 RAW', () => {
    const collectionS1 = { id: 'S1', instruments: [{ id: 'SAR', productTypes: [{ id: 'RAW' }] }] };

    const oqb = oDataHelpers.createAdvancedSearchQuery({ ...params, collections: [collectionS1] });
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `att/Name eq 'productType' and att/OData.CSC.StringAttribute/Value eq 'RAW'`,
    );
    expect(filter.value).not.toContain(`contains(Name,'RAW')`);
  });

  test('productType attribute filter is set correctly for S1 OCN', () => {
    const collectionS1 = { id: 'S1', instruments: [{ id: 'SAR', productTypes: [{ id: 'OCN' }] }] };

    const oqb = oDataHelpers.createAdvancedSearchQuery({ ...params, collections: [collectionS1] });
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `att/Name eq 'productType' and att/OData.CSC.StringAttribute/Value eq 'OCN'`,
    );
    expect(filter.value).not.toContain(`contains(Name,'OCN')`);
  });

  test('only contains name is set for S2', () => {
    const collectionS2 = { id: 'S2', instruments: [{ id: 'MSI', productTypes: [{ id: 'S2MSI1C' }] }] };
    const oqb = oDataHelpers.createAdvancedSearchQuery({ ...params, collections: [collectionS2] });
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(`contains(Name,'L1C')`);
    expect(filter.value).not.toContain(`and not contains(Name,'undefined')`);
  });

  test.each(['GIP_VIEDIR', 'GIP_R2EQOG'])('S2 auxiliary product type %s filters on contains name', (id) => {
    const collectionS2 = {
      id: 'S2',
      instruments: [{ id: 'S2AuxiliaryFiles', productTypes: [{ id, name: id, supportsGeometry: false }] }],
    };
    const oqb = oDataHelpers.createAdvancedSearchQuery({ ...params, collections: [collectionS2] });
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(`contains(Name,'${id}')`);
    expect(filter.value).not.toContain(`contains(Name,'undefined')`);
  });
});

describe('createAdvancedSearchQuery', () => {
  const productName = 'S2';
  const collectionS1 = { id: 'S1', label: 'SENTINEL-1', instruments: [{ id: 'SAR' }] };
  const collectionS2 = { id: 'S2', label: 'SENTINEL-2', instruments: [{ id: 'MSI' }] };
  const collectionS3 = {
    id: 'S3',
    label: 'SENTINEL-3',
    instruments: [
      {
        id: 'S3AuxiliaryFiles',
        label: 'Auxiliary Data File',
        supportsInstrumentName: false,
        productTypes: [
          {
            id: 'AUX_COMB__',
            name: 'AUX_COMB__',
            label: 'AUX_COMB',
            supportsGeometry: false,
            customFilterQueryByProductType: true,
          },
        ],
      },
    ],
  };
  const collectionDEM = { id: 'DEM', label: 'COP-DEM' };
  const fromTime = '2023-06-29T00:00:00.000Z';
  const toTime = '2023-06-29T23:59:59.999Z';
  const geometry = {
    type: 'Polygon',
    coordinates: [
      [
        [1, 1],
        [1, 2],
        [2, 2],
        [2, 1],
        [1, 1],
      ],
    ],
  };

  test('product name only', () => {
    const params = {
      name: productName,
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `contains(Name,'${productName}') and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime}`,
    );
  });

  test('product name and geometry only', () => {
    const params = {
      name: productName,
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `contains(Name,'${productName}') and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime} and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')`,
    );
  });

  test('one collection', () => {
    const params = {
      collections: [collectionS1],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq '${
        collectionS1.label
      }' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'instrumentShortName' and att/OData.CSC.StringAttribute/Value eq 'SAR') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  // 2 collections
  test('two collections', () => {
    const params = {
      collections: [collectionS1, collectionS2],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `(((Collection/Name eq '${
        collectionS1.label
      }' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'instrumentShortName' and att/OData.CSC.StringAttribute/Value eq 'SAR') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) or (Collection/Name eq '${
        collectionS2.label
      }' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'instrumentShortName' and att/OData.CSC.StringAttribute/Value eq 'MSI') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true)) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test.skip('collection with dates and collection without dates', () => {
    const params = {
      collections: [collectionS1, collectionDEM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `(((Collection/Name eq '${
        collectionS1.label
      }' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'instrumentShortName' and att/OData.CSC.StringAttribute/Value eq 'SAR') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime}) or (Collection/Name eq '${
        collectionDEM.label
      }' and (((contains(Name,'DGE_30') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (contains(Name,'DGE_90') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) or ((contains(Name,'DTE_30') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (contains(Name,'DTE_90') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')))) and Online eq true))`,
    );
  });

  test.skip('product name and collection without dates', () => {
    const params = {
      name: productName,
      collections: [collectionDEM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `contains(Name,'${productName}') and (Collection/Name eq '${
        collectionDEM.label
      }' and (((contains(Name,'DGE_30') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (contains(Name,'DGE_90') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) or ((contains(Name,'DTE_30') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (contains(Name,'DTE_90') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')))) and Online eq true)`,
    );
  });

  test('product name and collection with dates', () => {
    const params = {
      name: productName,
      collections: [collectionS1],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `contains(Name,'${productName}') and ((Collection/Name eq '${
        collectionS1.label
      }' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'instrumentShortName' and att/OData.CSC.StringAttribute/Value eq 'SAR') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('AUX_COMB__ product with customFilterQueryByProductType', () => {
    const params = {
      name: collectionS3.id,
      collections: [collectionS3],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `contains(Name,'S3') and ((Collection/Name eq '${collectionS3.label}' and Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'productType' and att/OData.CSC.StringAttribute/Value eq 'AUX_COMB__') and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });
});

describe('createAdvancedSearchQuery for CCM data', () => {
  const fromTime = '2006-01-29T00:00:00.000Z';
  const toTime = '2024-12-29T23:59:59.999Z';
  const geometry = {
    type: 'Polygon',
    coordinates: [
      [
        [1, 1],
        [1, 2],
        [2, 2],
        [2, 1],
        [1, 1],
      ],
    ],
  };

  test('one collection', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_URBAN_ATLAS',
          label: ' VHR Urban Atlas',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'VHR1-2_Urban_Atlas_2012',
              label: 'VHR Urban Atlas (2011–2013)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };

    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR1-2_Urban_Atlas_2012') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('VHR AGRI Campaign 2026', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_AGRI_CAMPAIGN',
          label: 'VHR AGRI Campaign',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'DG_AGRI_2026',
              label: '2026',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };

    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    const filter = oqb._findOption('filter');
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DG_AGRI_2026') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('two collections', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_EUROPE',
          label: 'Very High Resolution (VHR)',
          selected: true,
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'VHR_IMAGE_2015',
              label: 'VHR Europe (2014–2016)',
              customFilterQueryByDatasetFull: true,
            },
            {
              id: 'VHR_IMAGE_2021',
              label: 'VHR Europe (2020–2022)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };
    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2015') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2021') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('two collections part 2', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_EUROPE',
          label: 'Very High Resolution (VHR)',
          selected: true,
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'VHR_IMAGE_2015',
              label: 'VHR Europe (2014–2016)',
              customFilterQueryByDatasetFull: true,
            },
            {
              id: 'VHR_IMAGE_2024',
              label: 'VHR Europe (2023–2025)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };
    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2015') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2024') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('three collections', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_EUROPE',
          label: 'Very High Resolution (VHR)',
          selected: true,
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'VHR_IMAGE_2015',
              label: 'VHR Europe (2014–2016)',
              customFilterQueryByDatasetFull: true,
            },
            {
              id: 'VHR_IMAGE_2021',
              label: 'VHR Europe (2020–2022)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
        {
          id: 'VHR_URBAN_ATLAS',
          label: 'Very High Resolution (VHR)',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'VHR1-2_Urban_Atlas_2012',
              label: 'VHR Urban Atlas (2011–2013)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };
    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and (((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2015') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2021') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR1-2_Urban_Atlas_2012') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('one collection two product types with same product type id', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_EUROPE',
          label: 'Very High Resolution (VHR)',
          selected: true,
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'VHR_IMAGE_2018',
              label: 'VHR Europe (2017–2019)',
              productTypeIds: ['VHR_IMAGE_2018', 'VHR_IMAGE_2018_ENHANCED'],
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };

    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2018') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2018_ENHANCED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('one collection two product types with same product type id plus another collection with two product types', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_EUROPE',
          label: 'Very High Resolution (VHR)',
          selected: true,
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'VHR_IMAGE_2018',
              label: 'VHR Europe (2017–2019)',
              productTypeIds: ['VHR_IMAGE_2018', 'VHR_IMAGE_2018_ENHANCED'],
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
        {
          id: 'VHR_URBAN_ATLAS',
          label: 'Very High Resolution (VHR)',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'DAP_MG2b_01',
              label: 'VHR Urban Atlas (2006, 2009)',
              productTypeIds: ['DAP_MG2b_01', 'DAP_MG2b_02'],
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };

    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and (((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2018') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'VHR_IMAGE_2018_ENHANCED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) or ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DAP_MG2b_01') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DAP_MG2b_02') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('one collection DWH_MG2b_CORE_03 CCM', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'VHR_EUROPE',
          label: 'VHR Europe',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'DWH_MG2b_CORE_03',
              label: 'VHR Europe (2011–2013)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };

    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DWH_MG2b_CORE_03') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('one collection VHR Urban Atlas (2006, 2009) - two product types', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      instruments: [
        {
          id: 'VHR_URBAN_ATLAS',
          label: ' VHR Urban Atlas',
          productTypes: [
            {
              id: 'DAP_MG2b_01',
              label: 'VHR Urban Atlas (2006, 2009)',
              productTypeIds: ['DAP_MG2b_01', 'DAP_MG2b_02'],
            },
          ],
        },
      ],
    };

    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DAP_MG2b_01') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DAP_MG2b_02') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('one collection VHR DEM', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      instruments: [
        {
          id: 'VHR_EUROPE',
          label: 'VHR Europe',
          productTypes: [
            {
              id: 'DEM_VHR_2018',
              label: 'VHR DEM (2018)',
            },
          ],
        },
      ],
    };

    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DEM_VHR_2018')`,
    );
  });

  test('HR Europe collections', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'HR_EUROPE',
          label: 'HR Europe',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'DAP_MG2-3_01',
              label: 'HR Europe (2006, 2009)',
              customFilterQueryByDatasetFull: true,
              productTypeIds: ['DAP_MG2-3_01', 'DWH_MG2_CORE_02'],
            },
            {
              id: 'EUR_HR2_MULTITEMP',
              label: 'HR Europe monthly (Apr–Oct 2015))',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };
    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DAP_MG2-3_01') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DWH_MG2_CORE_02') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'EUR_HR2_MULTITEMP') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('MR Europe collections', () => {
    const collectionCCM = {
      id: 'OPTICAL',
      label: 'CCM Optical',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'MR_EUROPE',
          label: 'MR Europe',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'MR_IMAGE_2015',
              label: 'MR Europe monthly (Mar–Oct 2014)',
              customFilterQueryByDatasetFull: true,
            },
            {
              id: 'DWH_MG2-3_CORE_08',
              label: 'MR Europe monthly (2011–2012)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: true,
    };
    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'MR_IMAGE_2015') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DWH_MG2-3_CORE_08') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('CCM_SAR collections', () => {
    const collectionCCM = {
      id: 'CCM_SAR',
      label: 'CCM SAR',
      collectionName: 'CCM',
      instruments: [
        {
          id: 'HR-MR',
          label: 'HR-MR Sea Ice Monitoring',
          supportsInstrumentName: false,
          productTypes: [
            {
              id: 'DWH_MG1_CORE_11',
              label: 'HR-MR Sea Ice Monitoring (2011–2014)',
              customFilterQueryByDatasetFull: true,
            },
            {
              id: 'SAR_SEA_ICE',
              label: 'HR-MR Sea Ice Monitoring (2015–2024)',
              customFilterQueryByDatasetFull: true,
            },
          ],
        },
      ],
      supportsCloudCover: false,
    };
    const params = {
      collections: [collectionCCM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'DWH_MG1_CORE_11') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'SAR_SEA_ICE') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });
});

describe('createAdvancedSearchQuery for DEM data', () => {
  const fromTime = '2006-01-29T00:00:00.000Z';
  const toTime = '2024-12-29T23:59:59.999Z';
  const geometry = {
    type: 'Polygon',
    coordinates: [
      [
        [1, 1],
        [1, 2],
        [2, 2],
        [2, 1],
        [1, 1],
      ],
    ],
  };

  test('one collection selected', () => {
    const collectionDEM = {
      id: 'DEM',
      instruments: [
        {
          id: 'open',
          productTypes: [
            {
              id: 'COP-DEM_EEA-10-DGED',
              productTypes: [],
            },
          ],
        },
      ],
    };

    const params = {
      collections: [collectionDEM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_EEA-10-DGED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('more than one collection selected', () => {
    const collectionDEM = {
      id: 'DEM',
      instruments: [
        {
          id: 'restricted',
          productTypes: [
            {
              id: 'COP-DEM_EEA-10-DGED',
              productTypes: [],
            },
            {
              id: 'COP-DEM_EEA-10-INSP',
              productTypes: [],
            },
          ],
        },
      ],
    };

    const params = {
      collections: [collectionDEM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toEqual(
      `((Collection/Name eq 'CCM' and ((Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_EEA-10-DGED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}')) or (Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_EEA-10-INSP') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'))) and Online eq true) and ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`,
    );
  });

  test('no collections (on instruments level) selected', () => {
    const collectionDEM = {
      id: 'DEM',
      instruments: [],
    };

    const params = {
      collections: [collectionDEM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_EEA-10-DGED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'`,
    );
    expect(filter.value).toContain(
      `Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_EEA-10-INSP') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'`,
    );
    expect(filter.value).toContain(
      `Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-30-DGED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'`,
    );
    expect(filter.value).toContain(
      `Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-30-DTED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'`,
    );
    expect(filter.value).toContain(
      `Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-90-DGED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'`,
    );
    expect(filter.value).toContain(
      `Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'datasetFull' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-90-DTED') and OData.CSC.Intersects(area=geography'SRID=4326;${wellknown.stringify(
        geometry,
      )}'`,
    );
    expect(filter.value).toContain(`ContentDate/Start ge ${fromTime} and ContentDate/Start lt ${toTime})`);
  });
});

// The Sentinel Mosaics collection used to be searched through OData, with an S1 filter built
// from contains(Name,'_IW_mosaic_') / '_DH_mosaic_' and an S2 productType attribute filter.
// It is now searched through STAC (issue #1214), so those OData query-shape assertions were
// removed rather than updated - the code path they covered is unreachable for mosaics. What
// replaces them is the guard below plus the payload tests in
// src/api/STAC/STACSearchPayloadBuilder.test.ts.
describe('Sentinel Mosaics are searched through STAC, not OData', () => {
  test.each([
    ['Sentinel-1 IW monthly mosaics', S1_MONTHLY_MOSAIC_IW],
    ['Sentinel-1 DH monthly mosaics', S1_MONTHLY_MOSAIC_DH],
    ['Sentinel-2 quarterly mosaics', COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC],
  ])('%s resolve a STAC config, so FindProductsButton never builds an OData query', (_label, datasetId) => {
    expect(getSTACConfigForDatasetId(datasetId, recursiveCollections)).not.toBeNull();
  });
});

describe('createAdditionalFilters', () => {
  const fromTime = '2006-01-29T00:00:00.000Z';
  const toTime = '2024-12-29T23:59:59.999Z';
  const geometry = {
    type: 'Polygon',
    coordinates: [
      [
        [1, 1],
        [1, 2],
        [2, 2],
        [2, 1],
        [1, 1],
      ],
    ],
  };

  test('DEM dataset filter', () => {
    const collectionDEM = {
      id: 'DEM',
      instruments: [
        {
          id: 'open',
          productTypes: [
            {
              id: 'COP-DEM_EEA-10-DGED',
              productTypes: [],
            },
          ],
        },
      ],
      additionalFilters: {
        deliveryId: [
          {
            id: 'DEM',
            value: '2023_1',
            label: '2023_1',
          },
        ],
      },
    };

    const params = {
      collections: [collectionDEM],
      fromTime: moment.utc(fromTime).toDate().toISOString(),
      toTime: moment.utc(toTime).toDate().toISOString(),
      geometry: geometry,
    };

    const oqb = oDataHelpers.createAdvancedSearchQuery(params);
    expect(oqb?.options).not.toBeNull();
    const filter = oqb._findOption('filter');
    expect(filter).not.toBeNull();
    expect(filter.value).toContain(
      `(Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'dataset' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-30-DGED%2F2023_1') or Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'dataset' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-30-DTED%2F2023_1') or Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'dataset' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-90-DGED%2F2023_1') or Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'dataset' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_GLO-90-DTED%2F2023_1') or Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'dataset' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_EEA-10-DGED%2F2023_1') or Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'dataset' and att/OData.CSC.StringAttribute/Value eq 'COP-DEM_EEA-10-INSP%2F2023_1'))`,
    );
  });
});

describe('countGeometryRepetitions', () => {
  test('returns 1 for empty collections array', () => {
    expect(countGeometryRepetitions([])).toBe(1);
  });

  test('returns 1 for null collections', () => {
    expect(countGeometryRepetitions(null)).toBe(1);
  });

  test('returns 1 for single simple collection', () => {
    // S2 collection with all products supporting geometry uniformly
    const collections = [{ id: 'S2' }];
    const result = countGeometryRepetitions(collections);
    // S2 should have multiple instruments/productTypes so repetitions > 1
    expect(result).toBeGreaterThanOrEqual(1);
  });

  test('counts 1 repetition for instrument without explicit productTypes (geometry applied at instrument level)', () => {
    // When productTypes is undefined, hasProductTypeFilter = false → geometry optimisation fires at
    // instrument level (SAR supports InstrumentName and all its products support Geometry)
    const collections = [
      {
        id: 'S1',
        instruments: [{ id: 'SAR' }],
      },
    ];
    const result = countGeometryRepetitions(collections);
    expect(result).toBe(1);
  });

  test('counts repetitions for collection with instruments', () => {
    const collections = [
      {
        id: 'S1',
        instruments: [{ id: 'SAR' }],
      },
    ];
    const result = countGeometryRepetitions(collections);
    expect(result).toBeGreaterThanOrEqual(1);
  });

  test('counts repetitions for collection with specific product types', () => {
    const collections = [
      {
        id: 'S1',
        instruments: [
          {
            id: 'SAR',
            productTypes: [{ id: 'IW' }, { id: 'EW' }],
          },
        ],
      },
    ];
    const result = countGeometryRepetitions(collections);
    // Should count product types
    expect(result).toBeGreaterThanOrEqual(2);
  });

  test('counts repetitions for multiple collections', () => {
    const collections = [{ id: 'S1' }, { id: 'S2' }];
    const result = countGeometryRepetitions(collections);
    // Should be sum of repetitions for both collections
    expect(result).toBeGreaterThanOrEqual(2);
  });
});

describe('calculateMaxGeometryChars', () => {
  test('returns default value for empty collections', () => {
    // With 1 repetition: (6000 - 1000) / 1 - 60 = 4940
    // Clamped to max of 2000
    const result = calculateMaxGeometryChars([]);
    expect(result).toBe(2000);
  });

  test('returns lower value for more repetitions', () => {
    const fewCollections = [{ id: 'S1' }];
    const manyCollections = [{ id: 'S1' }, { id: 'S2' }, { id: 'S3' }];

    const resultFew = calculateMaxGeometryChars(fewCollections);
    const resultMany = calculateMaxGeometryChars(manyCollections);

    // More collections/repetitions should result in lower max chars
    expect(resultMany).toBeLessThanOrEqual(resultFew);
  });

  test('respects custom maxUrlLength', () => {
    const collections = [{ id: 'S2' }];

    const defaultResult = calculateMaxGeometryChars(collections);
    const smallerUrlResult = calculateMaxGeometryChars(collections, 3000);

    expect(smallerUrlResult).toBeLessThan(defaultResult);
  });

  test('returns at least 100 chars minimum', () => {
    // Even with many collections, should not go below 100
    const manyCollections = Array.from({ length: 20 }, () => ({ id: 'S1' }));
    const result = calculateMaxGeometryChars(manyCollections);
    expect(result).toBeGreaterThanOrEqual(100);
  });

  test('returns at most 2000 chars maximum', () => {
    // Even with few collections, should not exceed 2000
    const result = calculateMaxGeometryChars([]);
    expect(result).toBeLessThanOrEqual(2000);
  });
});

describe('getDatasetIdFromProductType - CTY/CTYCL dataset identifiers', () => {
  const makeAttrs = (datasetIdentifier) => [
    { Name: 'fileFormat', Value: 'cog' },
    { Name: 'datasetIdentifier', Value: datasetIdentifier },
  ];

  test('CTY dataset identifier maps to COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1', () => {
    const result = getDatasetIdFromProductType(
      'crop_types',
      makeAttrs(COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTY),
    );
    expect(result).toBe(COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1);
  });

  test('CTYCL dataset identifier maps to COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1', () => {
    const result = getDatasetIdFromProductType(
      'crop_types',
      makeAttrs(COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTYCL),
    );
    expect(result).toBe(COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1);
  });

  test('CTY and CTYCL identifiers both map to the same dataset constant', () => {
    const resultCTY = getDatasetIdFromProductType(
      'crop_types',
      makeAttrs(COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTY),
    );
    const resultCTYCL = getDatasetIdFromProductType(
      'crop_types',
      makeAttrs(COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTYCL),
    );
    expect(resultCTY).toBe(resultCTYCL);
  });

  test('returns null when productType is null', () => {
    const result = getDatasetIdFromProductType(null, []);
    expect(result).toBeNull();
  });

  test('returns undefined for an unknown product type string', () => {
    const result = getDatasetIdFromProductType('unknown_product_type', []);
    expect(result).toBeUndefined();
  });
});

describe('getDatasetIdFromProductType — urban_atlas', () => {
  const lcuDatasetIdentifier = 'clms_ua_land-cover-land-use_europe_V025ha_3yearly_v1';
  const lcucDatasetIdentifier = 'clms_ua_land-cover-land-use-change_europe_V010ha_3yearly_v1';
  const stlDatasetIdentifier = 'clms_ua_street-tree-layer_europe_V005ha_3yearly_v1';

  const makeAttrs = (datasetIdentifier, nominalDate) => {
    const attrs = [{ Name: 'datasetIdentifier', Value: datasetIdentifier }];
    if (nominalDate !== undefined) {
      attrs.push({ Name: 'nominalDate', Value: nominalDate });
    }
    return attrs;
  };

  test('LCU 2018: returns COPERNICUS_CLMS_UA_LCU_2018_VECTOR when nominalDate starts with 2018', () => {
    const result = getDatasetIdFromProductType(
      'urban_atlas',
      makeAttrs(lcuDatasetIdentifier, '2018-01-01T00:00:00Z'),
    );
    expect(result).toBe(COPERNICUS_CLMS_UA_LCU_2018_VECTOR);
  });

  test('LCU 2021: returns COPERNICUS_CLMS_UA_LCU_2021_VECTOR when nominalDate starts with 2021', () => {
    const result = getDatasetIdFromProductType(
      'urban_atlas',
      makeAttrs(lcuDatasetIdentifier, '2021-01-01T00:00:00Z'),
    );
    expect(result).toBe(COPERNICUS_CLMS_UA_LCU_2021_VECTOR);
  });

  test('LCU missing nominalDate: returns undefined (no year-agnostic fallback key)', () => {
    const result = getDatasetIdFromProductType('urban_atlas', makeAttrs(lcuDatasetIdentifier));
    expect(result).toBeUndefined();
  });

  test('LCU null nominalDate: does not throw and returns undefined', () => {
    const result = getDatasetIdFromProductType('urban_atlas', makeAttrs(lcuDatasetIdentifier, null));
    expect(result).toBeUndefined();
  });

  test('LCUC: returns COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR', () => {
    const result = getDatasetIdFromProductType('urban_atlas', makeAttrs(lcucDatasetIdentifier));
    expect(result).toBe(COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR);
  });

  test('STL: returns COPERNICUS_CLMS_UA_STL_2021_VECTOR', () => {
    const result = getDatasetIdFromProductType('urban_atlas', makeAttrs(stlDatasetIdentifier));
    expect(result).toBe(COPERNICUS_CLMS_UA_STL_2021_VECTOR);
  });

  test('LCU with unmatched nominalDate: returns undefined (year not 2018 or 2021)', () => {
    const result = getDatasetIdFromProductType(
      'urban_atlas',
      makeAttrs(lcuDatasetIdentifier, '2012-01-01T00:00:00Z'),
    );
    expect(result).toBeUndefined();
  });

  test('unknown datasetIdentifier: returns undefined without throwing', () => {
    const result = getDatasetIdFromProductType('urban_atlas', makeAttrs('clms_ua_unknown_dataset'));
    expect(result).toBeUndefined();
  });
});

describe('getDatasetIdFromProductType — S3C OLCI private products', () => {
  test('OL_1_EFR____PRIVATE maps to S3OLCI_CDAS', () => {
    const result = getDatasetIdFromProductType('OL_1_EFR____PRIVATE', []);
    expect(result).toBe(S3OLCI_CDAS);
  });

  test('OL_1_ERR____PRIVATE maps to S3OLCI_CDAS', () => {
    const result = getDatasetIdFromProductType('OL_1_ERR____PRIVATE', []);
    expect(result).toBe(S3OLCI_CDAS);
  });
});

describe('getDatasetIdFromProductType — OLCI calibration product types (#1294)', () => {
  test.each([
    ['OL_1_RAC___', S3OLCI_CDAS],
    ['OL_1_SPC___', S3OLCI_CDAS],
  ])('%s maps to S3OLCI_CDAS', (productType, expectedDatasetId) => {
    const result = getDatasetIdFromProductType(productType, []);
    expect(result).toBe(expectedDatasetId);
  });
});

describe('getDatasetIdFromProductType — S3 Visualize dataset mapping has no platform branching', () => {
  const makePlatformAttrs = (platform) => [{ Name: 'platformSerialIdentifier', Value: platform }];

  test.each([
    ['SL_1_RBT___', S3SLSTR_CDAS],
    ['SL_2_LST___', S3SLSTRL2_CDAS],
    ['OL_2_LFR___', S3OLCIL2_LAND],
    ['OL_2_WFR___', S3OLCIL2_WATER],
    ['SY_2_V10___', S3SYNERGY_L2_V10],
    ['SY_2_SYN___', S3SYNERGY_L2_SYN],
    ['SY_2_VG1___', S3SYNERGY_L2_VG1],
  ])(
    '%s maps to the same dataset id regardless of S3A/S3B/S3C platform',
    (productType, expectedDatasetId) => {
      ['A', 'B', 'C'].forEach((platform) => {
        const result = getDatasetIdFromProductType(productType, makePlatformAttrs(platform));
        expect(result).toBe(expectedDatasetId);
      });
    },
  );
});

describe('getODataCollectionInfoFromDatasetId — S3OLCI_CDAS reverse lookup', () => {
  test('resolves to the public OL_1_EFR___ product type, not a _PRIVATE variant', () => {
    getDataSourceHandler.mockReturnValueOnce({ datasetSearchIds: { [S3OLCI_CDAS]: 'OLCI' } });
    const result = getODataCollectionInfoFromDatasetId(S3OLCI_CDAS, {});
    expect(result[0].productType).toBe('OL_1_EFR___');
  });
});

describe('getODataCollectionInfoFromDatasetId — UA vector datasets', () => {
  const expectedCollectionId = 'CLMS_LAND_COVER_AND_LAND_USE_IN_PRIORITY_AREAS';

  test.each([
    [COPERNICUS_CLMS_UA_LCU_2018_VECTOR, 'clms_ua_land-cover-land-use_europe_V025ha_3yearly_v1_2018'],
    [COPERNICUS_CLMS_UA_LCU_2021_VECTOR, 'clms_ua_land-cover-land-use_europe_V025ha_3yearly_v1_2021'],
    [COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR, 'clms_ua_land-cover-land-use-change_europe_V010ha_3yearly_v1'],
    [COPERNICUS_CLMS_UA_STL_2021_VECTOR, 'clms_ua_street-tree-layer_europe_V005ha_3yearly_v1'],
  ])('%s returns correct collection, instrument and productType', (datasetId, expectedProductType) => {
    const result = getODataCollectionInfoFromDatasetId(datasetId, {});
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(expectedCollectionId);
    expect(result[0].instrument).toBe('URBAN_ATLAS');
    expect(result[0].productType).toBe(expectedProductType);
    expect(result[0].selectedFilters).toEqual({});
  });
});

describe('getODataCollectionInfoFromDatasetId — VLCC split-collection datasets', () => {
  const expectedCollectionId = 'CLMS_LAND_COVER_AND_LAND_USE_MAPPING';

  const assertSingleResult = (result, instrument, productType) => {
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(expectedCollectionId);
    expect(result[0].instrument).toBe(instrument);
    expect(result[0].productType).toBe(productType);
    expect(result[0].selectedFilters).toEqual({});
  };

  const assertTwoResults = (result, instrument, productTypeA, productTypeB) => {
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(expectedCollectionId);
    expect(result[0].instrument).toBe(instrument);
    expect(result[0].productType).toBe(productTypeA);
    expect(result[0].selectedFilters).toEqual({});
    expect(result[1].id).toBe(expectedCollectionId);
    expect(result[1].instrument).toBe(instrument);
    expect(result[1].productType).toBe(productTypeB);
    expect(result[1].selectedFilters).toEqual({});
  };

  describe('COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1;
    const instrument = 'CROP_TYPES';

    test('confidence layerId returns single CTYCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS.CTYCL,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTYCL,
      );
    });

    test('main layerId returns single CTY entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS.CTY,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTY,
      );
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTYCL,
        COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTY,
      );
    });
  });

  describe('COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1;
    const instrument = 'CROPPING_PATTERNS';

    test('confidence layerId returns single FLPCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS.FLPCL,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLPCL);
    });

    test('main layerId returns single FLP entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS.FLP,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLP);
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLPCL,
        COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLP,
      );
    });
  });
  describe('COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1;
    const instrument = 'CROPPING_PATTERNS';

    test('confidence layerId returns single CPBSBCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_LAYER_IDS.CPBSBCL,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSBCL);
    });

    test('main layerId returns single CPBSB entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_LAYER_IDS.CPBSB,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSB);
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSBCL,
        COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSB,
      );
    });
  });

  describe('COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1;
    const instrument = 'CROPPING_PATTERNS';

    test('confidence layerId returns single CPFLDCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS.CPFLDCL,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLDCL);
    });

    test('main layerId returns single CPFLD entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS.CPFLD,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLD);
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLDCL,
        COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLD,
      );
    });
  });

  describe('COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1;
    const instrument = 'CROPPING_PATTERNS';

    test('confidence layerId returns single CPBSACL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS.CPBSACL,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSACL);
    });

    test('main layerId returns single CPBSA entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS.CPBSA,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSA);
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSACL,
        COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSA,
      );
    });
  });

  describe('COPERNICUS_CLMS_DLT_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_DLT_10M_YEARLY_V1;
    const instrument = 'DOMINANT_LEAF_TYPE';

    test('confidence layerId returns single DLTCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS.DLTCL,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLTCL);
    });

    test('main layerId returns single DLT entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS.DLT,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLT);
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLTCL,
        COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLT,
      );
    });
  });

  describe('COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1;
    const instrument = 'CROPPING_PATTERNS';

    test('confidence layerId returns single CPMCDCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS.CPMCDCL,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCDCL);
    });

    test('main layerId returns single CPMCD entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS.CPMCD,
      });
      assertSingleResult(result, instrument, COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCD);
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCDCL,
        COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCD,
      );
    });
  });

  describe('COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1;
    const instrument = 'CROPPING_PATTERNS';

    test('confidence layerId returns single CPMCECL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCECL,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCECL,
      );
    });

    test('main layerId returns single CPMCE entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCE,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCE,
      );
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCECL,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCE,
      );
    });
  });

  describe('COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1;
    const instrument = 'CROPPING_PATTERNS';

    test('confidence layerId returns single CPMCHCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCHCL,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCHCL,
      );
    });

    test('main layerId returns single CPMCH entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCH,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCH,
      );
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCHCL,
        COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCH,
      );
    });
  });

  describe('COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1;
    const instrument = 'TREE_COVER_DENSITY';

    test('confidence layerId returns single TCPCCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS.TCPCCL,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPCCL,
      );
    });

    test('main layerId returns single TCPC entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS.TCPC,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPC,
      );
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPCCL,
        COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPC,
      );
    });
  });

  describe('COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1;
    const instrument = 'GRASSLAND_AND_HERBACEOUS';

    test('confidence layerId returns single GRACCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS.GRACCL,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRACCL,
      );
    });

    test('main layerId returns single GRAC entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS.GRAC,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRAC,
      );
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRACCL,
        COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRAC,
      );
    });
  });

  describe('COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1;
    const instrument = 'GRASSLAND_AND_HERBACEOUS';

    test('confidence layerId returns single GRACL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRACL,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRACL,
      );
    });

    test('main layerId returns single GRA entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRA,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRA,
      );
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRACL,
        COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRA,
      );
    });
  });

  describe('COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1', () => {
    const datasetId = COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1;
    const instrument = 'TREE_COVER_DENSITY';

    test('confidence layerId returns single TCDCL entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS.TCDCL,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCDCL,
      );
    });

    test('main layerId returns single TCD entry', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {
        layerId: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS.TCD,
      });
      assertSingleResult(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCD,
      );
    });

    test('no layerId returns both entries', () => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      assertTwoResults(
        result,
        instrument,
        COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCDCL,
        COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCD,
      );
    });
  });
});

describe('getODataCollectionInfoFromDatasetId — VLCC forest type (single collection)', () => {
  const expectedCollectionId = 'CLMS_LAND_COVER_AND_LAND_USE_MAPPING';

  test('always returns a single entry regardless of layerId', () => {
    const result = getODataCollectionInfoFromDatasetId(
      COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1,
      {},
    );
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(expectedCollectionId);
    expect(result[0].instrument).toBe('FOREST_TYPE');
    expect(result[0].productType).toBe(
      COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
    );
    expect(result[0].selectedFilters).toEqual({});
  });

  test('returns the same single entry when an arbitrary layerId is provided', () => {
    const result = getODataCollectionInfoFromDatasetId(
      COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1,
      {
        layerId: 'some-layer-id',
      },
    );
    expect(result).toHaveLength(1);
    expect(result[0].instrument).toBe('FOREST_TYPE');
    expect(result[0].productType).toBe(
      COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
    );
  });
});

describe('getODataCollectionInfoFromDatasetId — CPSCE (single collection)', () => {
  const expectedCollectionId = 'CLMS_LAND_COVER_AND_LAND_USE_MAPPING';

  test('always returns a single CROPPING_PATTERNS entry', () => {
    const result = getODataCollectionInfoFromDatasetId(COPERNICUS_CLMS_CPSCE_10M_YEARLY_V1, {});
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(expectedCollectionId);
    expect(result[0].instrument).toBe('CROPPING_PATTERNS');
    expect(result[0].productType).toBe('clms_vlcc_secondary-crop-emergence_europe_10m_yearly_v1');
    expect(result[0].selectedFilters).toEqual({});
  });

  test('returns the same single entry when an arbitrary layerId is provided', () => {
    const result = getODataCollectionInfoFromDatasetId(COPERNICUS_CLMS_CPSCE_10M_YEARLY_V1, {
      layerId: 'some-layer-id',
    });
    expect(result).toHaveLength(1);
    expect(result[0].instrument).toBe('CROPPING_PATTERNS');
    expect(result[0].productType).toBe('clms_vlcc_secondary-crop-emergence_europe_10m_yearly_v1');
  });
});

describe('getODataCollectionInfoFromDatasetId — ICD (single collection)', () => {
  test('always returns a single WATER_AND_ICE_COVER entry', () => {
    const result = getODataCollectionInfoFromDatasetId(
      COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
      {},
    );
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('CLMS_BIOGEOPHYSICAL_PARAMETERS');
    expect(result[0].instrument).toBe('WATER_AND_ICE_COVER');
    expect(result[0].productType).toBe('clms_wsi_ice-cover-duration_europe_utm_20m_yearly_v1');
    expect(result[0].selectedFilters).toEqual({});
  });
});

describe('getDatasetIdFromProductType — WSI products with several projection/resolution variants (#1323)', () => {
  const makeAttrs = (datasetIdentifier) => [
    { Name: 'fileFormat', Value: 'cog' },
    { Name: 'datasetIdentifier', Value: datasetIdentifier },
  ];

  test.each([
    [
      'water_extent',
      COPERNICUS_CLMS_WSI_WATER_COVER_DURATION_EUROPE_UTM_10M_YEARLY_V1,
      [
        'clms_wsi_water-cover-duration_europe_utm_10m_yearly_v1',
        'clms_wsi_water-cover-duration_europe_laea_10m_yearly_v1',
        'clms_wsi_water-cover-duration_europe_laea_100m_yearly_v1',
      ],
    ],
    [
      'water_extent',
      COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
      [
        'clms_wsi_high-resolution-water-layer_europe_laea_10m_3yearly_v1',
        'clms_wsi_high-resolution-water-layer_europe_utm_10m_3yearly_v1',
        'clms_wsi_high-resolution-water-layer_europe_laea_100m_3yearly_v1',
      ],
    ],
    [
      'river_and_lake_ice_extent',
      COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
      [
        'clms_wsi_ice-cover-duration_europe_utm_20m_yearly_v1',
        'clms_wsi_ice-cover-duration_europe_laea_20m_yearly_v1',
        'clms_wsi_ice-cover-duration_europe_laea_100m_yearly_v1',
      ],
    ],
  ])(
    '%s: every projection/resolution variant maps to the same dataset',
    (productType, datasetId, identifiers) => {
      identifiers.forEach((identifier) => {
        expect(getDatasetIdFromProductType(productType, makeAttrs(identifier))).toBe(datasetId);
      });
    },
  );
});

describe('getODataCollectionInfoFromDatasetId — WSI High Resolution Water Layer', () => {
  test('returns a single WATER_EXTENT entry whose productType is the Search item id', () => {
    const result = getODataCollectionInfoFromDatasetId(
      COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
      {},
    );
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('CLMS_BIOGEOPHYSICAL_PARAMETERS');
    expect(result[0].instrument).toBe('WATER_EXTENT');
    expect(result[0].productType).toBe('clms_wsi_high-resolution-water-layer_europe_laea_10m_3yearly_v1');
    expect(result[0].selectedFilters).toEqual({});
  });
});

describe('getODataCollectionInfoFromDatasetId — WSI Water and Ice Cover (grouped search)', () => {
  test.each([
    [COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1],
    [COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1],
    [COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1],
  ])(
    '%s returns a single WATER_AND_ICE_COVER entry with the shared search group productType',
    (datasetId) => {
      const result = getODataCollectionInfoFromDatasetId(datasetId, {});
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('CLMS_BIOGEOPHYSICAL_PARAMETERS');
      expect(result[0].instrument).toBe('WATER_AND_ICE_COVER');
      expect(result[0].productType).toBe('clms_wsi_water-ice-cover-search_group');
      expect(result[0].selectedFilters).toEqual({});
    },
  );

  test('all three datasets resolve to the same productType (OR logic across datasets)', () => {
    const results = [
      COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1,
      COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
      COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1,
    ].map((datasetId) => getODataCollectionInfoFromDatasetId(datasetId, {})[0].productType);

    expect(new Set(results).size).toBe(1);
  });
});

describe('CLMS Bio-geophysical Parameters filter helpers', () => {
  const cloudCoverAttrPrefix =
    "Attributes/OData.CSC.DoubleAttribute/any(att:att/Name eq 'cloudCover' and att/OData.CSC.DoubleAttribute/Value";
  const projectionAttrPrefix =
    "Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'projectionName' and att/OData.CSC.StringAttribute/Value eq";
  const gridLabelAttrPrefix =
    "Attributes/OData.CSC.StringAttribute/any(att:att/Name eq 'gridLabel' and att/OData.CSC.StringAttribute/Value eq";

  describe('createBiogeophysicalCloudCoverFilter', () => {
    test('uses le operator for cloud cover', () => {
      const filter = createBiogeophysicalCloudCoverFilter('cloudCover', 50);
      const queryString = filter.getQueryString();
      expect(queryString).toContain(`${cloudCoverAttrPrefix} le 50)`);
      expect(queryString).not.toContain(`${cloudCoverAttrPrefix} eq 50)`);
    });

    test('applies the provided value', () => {
      const filter = createBiogeophysicalCloudCoverFilter('cloudCover', 0);
      expect(filter.getQueryString()).toContain(`${cloudCoverAttrPrefix} le 0)`);
    });
  });

  describe('createBiogeophysicalProjectionGridFilter', () => {
    test('parses UTM 20m compound value into projectionName and gridLabel filters', () => {
      const filter = createBiogeophysicalProjectionGridFilter('gridLabel', 'utm|20m');
      const queryString = filter.getQueryString();
      expect(queryString).toContain(`${projectionAttrPrefix} 'utm')`);
      expect(queryString).toContain(`${gridLabelAttrPrefix} '20m')`);
    });

    test('parses LAEA 100m compound value into projectionName and gridLabel filters', () => {
      const filter = createBiogeophysicalProjectionGridFilter('gridLabel', 'laea|100m');
      const queryString = filter.getQueryString();
      expect(queryString).toContain(`${projectionAttrPrefix} 'laea')`);
      expect(queryString).toContain(`${gridLabelAttrPrefix} '100m')`);
    });

    test('combines projectionName and gridLabel with AND', () => {
      const filter = createBiogeophysicalProjectionGridFilter('gridLabel', 'utm|60m');
      const queryString = filter.getQueryString();
      const projPos = queryString.indexOf("Name eq 'projectionName'");
      const gridPos = queryString.indexOf("Name eq 'gridLabel'");
      const andPos = queryString.indexOf(' and ');
      expect(projPos).toBeGreaterThanOrEqual(0);
      expect(gridPos).toBeGreaterThanOrEqual(0);
      expect(andPos).toBeGreaterThanOrEqual(0);
    });
  });
});

describe('CCM thermal product type <-> dataset mapping', () => {
  it('maps IR1_LST_L2 to the MR Thermal LST dataset', () => {
    expect(getDatasetIdFromProductType('IR1_LST_L2', [])).toBe(CDSE_CCM_MR_THERMAL_LST_COLLECTION);
  });

  it('maps the MR Thermal LST dataset to the CCM Thermal MR IR1_LST_L2 search config', () => {
    expect(getODataCollectionInfoFromDatasetId(CDSE_CCM_MR_THERMAL_LST_COLLECTION, {})).toEqual([
      { id: ODataCollections.CCM_THERMAL.id, instrument: 'MR', productType: 'IR1_LST_L2' },
    ]);
  });
});

describe('CCM hyperspectral product type <-> dataset mapping', () => {
  it('maps HSI_SCA_L2 to the HR Hyperspectral Hyperfield dataset', () => {
    expect(getDatasetIdFromProductType('HSI_SCA_L2', [])).toBe(
      CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
    );
  });

  it('maps HSI_SCA_L1 (Hyperfield L1C) to the HR Hyperspectral Hyperfield dataset', () => {
    expect(
      getDatasetIdFromProductType('HSI_SCA_L1', [
        { Name: 'collectionName', Value: 'ccm-hyperspectral-ref-hr' },
      ]),
    ).toBe(CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION);
  });

  it('does not link the HR Landcover dataset to search results (issue #1385)', () => {
    expect(getODataCollectionInfoFromDatasetId(CDSE_CCM_HR_LANDCOVER_COLLECTION, {})).toBeNull();
  });

  it('maps the HR Hyperspectral Hyperfield dataset to the CCM Hyperspectral HR HSI_SCA_L2 search config', () => {
    expect(getODataCollectionInfoFromDatasetId(CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION, {})).toEqual([
      { id: ODataCollections.CCM_HYPERSPECTRAL.id, instrument: 'HR', productType: 'HSI_SCA_L2' },
    ]);
  });

  it('maps HSI_SCA_L2 from the VHR STAC collection to the HR Hyperspectral Airborne dataset', () => {
    expect(
      getDatasetIdFromProductType('HSI_SCA_L2', [
        { Name: 'collectionName', Value: 'ccm-hyperspectral-ref-vhr' },
      ]),
    ).toBe(CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION);
  });

  it('maps HSI_SCA_L2 from the HR STAC collection to the HR Hyperspectral Hyperfield dataset', () => {
    expect(
      getDatasetIdFromProductType('HSI_SCA_L2', [
        { Name: 'collectionName', Value: 'ccm-hyperspectral-ref-hr' },
      ]),
    ).toBe(CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION);
  });

  it('maps the HR Hyperspectral Airborne dataset to the CCM Hyperspectral VHR HSI_SCA_L2 search config', () => {
    expect(getODataCollectionInfoFromDatasetId(CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, {})).toEqual([
      { id: ODataCollections.CCM_HYPERSPECTRAL.id, instrument: 'VHR', productType: 'HSI_SCA_L2' },
    ]);
  });
});

describe('getODataCollectionInfoFromDatasetId — Vegetation Phenology and Productivity Parameters', () => {
  test.each([
    [COPERNICUS_CLMS_LSP_300M_YEARLY_V1, 'lsp_global_300m_yearly_v1'],
    [COPERNICUS_CLMS_LSP_300M_YEARLY_V2, 'lsp_global_300m_yearly_v2'],
    [COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1, 'clms_vpp_vpp-ampl_europe_utm_10m_yearly_v1'],
    [COPERNICUS_CLMS_VPP_VPP_QFLAG_EUROPE_UTM_10M_YEARLY_V1, 'clms_vpp_vpp-qflag_europe_utm_10m_yearly_v1'],
    [COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1, 'clms_vpp_vpp-tprod_europe_utm_10m_yearly_v1'],
  ])('%s returns a single VPP entry whose productType is its Search item id', (datasetId, productType) => {
    const result = getODataCollectionInfoFromDatasetId(datasetId, {});
    expect(result).toEqual([
      {
        id: ODataCollections.CLMS_BIOGEOPHYSICAL_PARAMETERS.id,
        instrument: 'VEGETATION_PHENOLOGY_AND_PRODUCTIVITY_PARAMETERS',
        productType,
        selectedFilters: {},
      },
    ]);
  });
});

describe('getDatasetIdFromProductType — Vegetation Phenology and Productivity Parameters', () => {
  const makeAttrs = (datasetIdentifier) => [
    { Name: 'datasetIdentifier', Value: datasetIdentifier },
    { Name: 'fileFormat', Value: 'cog' },
  ];

  test.each([
    ['clms_vpp_vpp-ampl_europe_utm_10m_yearly_v1', COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1],
    ['clms_vpp_vpp-tprod_europe_utm_10m_yearly_v1', COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1],
  ])('maps a %s search result back to its dataset id', (datasetIdentifier, expectedDatasetId) => {
    const result = getDatasetIdFromProductType(
      'vegetation_phenology_and_productivity_parameters',
      makeAttrs(datasetIdentifier),
    );
    expect(result).toBe(expectedDatasetId);
  });
});

describe('Vegetation Seasonal Trajectories', () => {
  test('ST-PPI routes to its own Search instrument', () => {
    expect(
      getODataCollectionInfoFromDatasetId(COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1, {}),
    ).toEqual([
      {
        id: ODataCollections.CLMS_BIOGEOPHYSICAL_PARAMETERS.id,
        instrument: 'VEGETATION_SEASONAL_TRAJECTORIES',
        productType: 'clms_vpp_st-ppi_europe_utm_10m_10daily_v1',
        selectedFilters: {},
      },
    ]);
  });

  test('maps an ST-PPI search result back to its dataset id', () => {
    const result = getDatasetIdFromProductType('vegetation_seasonal_trajectories', [
      { Name: 'datasetIdentifier', Value: 'clms_vpp_st-ppi_europe_utm_10m_10daily_v1' },
      { Name: 'fileFormat', Value: 'cog' },
    ]);
    expect(result).toBe(COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1);
  });
});
