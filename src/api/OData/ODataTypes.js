const ODataEntity = {
  Products: 'Products',
};

const ODataQueryOption = {
  top: 'top',
  orderby: 'orderby',
  filter: 'filter',
  skip: 'skip',
  expand: 'expand',
  count: 'count',
  value: 'value',
  nodes: 'Nodes',
  [ODataEntity.Products]: ODataEntity.Products,
};

const ODataFilterOperator = {
  eq: 'eq',
  gt: 'gt',
  ge: 'ge',
  le: 'le',
  lt: 'lt',
  ne: 'ne',
};

const ODataValueTypeAttribute = {
  DoubleAttribute: 'OData.CSC.DoubleAttribute',
  StringAttribute: 'OData.CSC.StringAttribute',
  IntegerAttribute: 'OData.CSC.IntegerAttribute',
  DateTimeOffsetAttribute: 'OData.CSC.DateTimeOffsetAttribute',
};

const OrderingDirection = {
  desc: 'desc',
  asc: 'asc',
};

const ODataProductFileExtension = {
  ZIP: 'zip',
  TGZ: 'tgz',
  EOF: 'eof',
  TAR: 'tar',
};

// Sentinel-2 auxiliary products stored as TGZ archives. GIP_R2EQOG and GIP_VIEDIR are searched as one entry,
// but their results report band-level product types (e.g. GIP_VIEDIR_B05), so every band needs its own key.
const S2_AUX_TGZ_PRODUCT_TYPES = [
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
const S2_AUX_BAND_GROUPS = ['GIP_R2EQOG', 'GIP_VIEDIR'];
const S2_AUX_BANDS = [
  'B01',
  'B02',
  'B03',
  'B04',
  'B05',
  'B06',
  'B07',
  'B08',
  'B8A',
  'B09',
  'B10',
  'B11',
  'B12',
];

const S2AuxTgzProductTypeExtension = Object.fromEntries(
  [
    ...S2_AUX_TGZ_PRODUCT_TYPES,
    ...S2_AUX_BAND_GROUPS.flatMap((group) => S2_AUX_BANDS.map((band) => `${group}_${band}`)),
  ].map((productType) => [productType, ODataProductFileExtension.TGZ]),
);

// by default product can be downloaded as zip
// but some product types are not stored as zip archives
const ODataProductTypeExtension = {
  ...S2AuxTgzProductTypeExtension,
  AMH_ERRMAT: ODataProductFileExtension.EOF,
  AMH_ERRMAT_PRIVATE: ODataProductFileExtension.EOF,
  AMV_ERRMAT: ODataProductFileExtension.EOF,
  AMV_ERRMAT_PRIVATE: ODataProductFileExtension.EOF,
  AUX_GNSSRD: ODataProductFileExtension.TGZ,
  AUX_GNSSRD_PRIVATE: ODataProductFileExtension.TGZ,
  AUX_MOEORB: ODataProductFileExtension.EOF,
  AUX_MOEORB_PRIVATE: ODataProductFileExtension.EOF,
  AUX_POEORB: ODataProductFileExtension.EOF,
  AUX_POEORB_PRIVATE: ODataProductFileExtension.EOF,
  AUX_PREORB: ODataProductFileExtension.EOF,
  AUX_PREORB_PRIVATE: ODataProductFileExtension.EOF,
  AUX_PROQUA: ODataProductFileExtension.TGZ,
  AUX_PROQUA_PRIVATE: ODataProductFileExtension.TGZ,
  AUX_RESORB: ODataProductFileExtension.EOF,
  AUX_RESORB_PRIVATE: ODataProductFileExtension.EOF,
  AUX_PRCPTF: ODataProductFileExtension.EOF,
  SR___MDO_AX: ODataProductFileExtension.TGZ,
  SR___POE_AX: ODataProductFileExtension.TGZ,
  SR_2_TDP_LI: ODataProductFileExtension.EOF,
  SR_2_TDP_HY: ODataProductFileExtension.EOF,
  MSI_L1B_GR: ODataProductFileExtension.TAR,
  MSI_L1B_DS: ODataProductFileExtension.TAR,
};

const ODataCollections = {
  S1: { id: 'S1', label: 'SENTINEL-1' },
  S2: { id: 'S2', label: 'SENTINEL-2' },
  S3: { id: 'S3', label: 'SENTINEL-3' },
  S5P: { id: 'S5P', label: 'SENTINEL-5P' },
  S6: { id: 'S6', label: 'SENTINEL-6' },
  GLOBAL_MOSAICS: { id: 'GLOBAL-MOSAICS', label: 'Sentinel Mosaics', collection: 'GLOBAL-MOSAICS' },
  OPTICAL: { id: 'OPTICAL', label: 'CCM Optical', collection: 'CCM' },
  DEM: { id: 'DEM', label: 'Copernicus DEM', collection: 'CCM' },
  CCM_SAR: { id: 'CCM_SAR', label: 'CCM SAR', collection: 'CCM' },
  // STAC-only (OroraTech): deliberately no OData `collection`, so it stays out of the OData-based CCM paths
  // (see CCM_COLLECTION_IDS in hooks/stac.utils.js). Its STAC collection is set on the MR instrument.
  CCM_THERMAL: { id: 'CCM_THERMAL', label: 'CCM Thermal' },
  // STAC-only (Kuva Space): same as CCM_THERMAL, no OData `collection`. Its STAC collection is set on the HR instrument.
  CCM_HYPERSPECTRAL: { id: 'CCM_HYPERSPECTRAL', label: 'CCM Hyperspectral' },
  CLMS_BIOGEOPHYSICAL_PARAMETERS: {
    id: 'CLMS_BIOGEOPHYSICAL_PARAMETERS',
    label: 'CLMS Bio-geophysical Parameters',
    collection: 'CLMS',
  },
  CLMS_LAND_COVER_AND_LAND_USE_MAPPING: {
    id: 'CLMS_LAND_COVER_AND_LAND_USE_MAPPING',
    label: 'CLMS Land Cover and Land Use Mapping',
    collection: 'CLMS',
  },
  CLMS_PRIORITY_AREA_MONITORING: {
    id: 'CLMS_PRIORITY_AREA_MONITORING',
    label: 'CLMS Priority Area Monitoring',
    collection: 'CLMS',
  },
  CLMS_LAND_COVER_AND_LAND_USE_IN_PRIORITY_AREAS: {
    id: 'CLMS_LAND_COVER_AND_LAND_USE_IN_PRIORITY_AREAS',
    label: 'CLMS Land Cover and Land Use in Priority Areas',
    collection: 'CLMS',
  },
  LANDSAT8: { id: 'LANDSAT-8', label: 'LANDSAT-8', collection: 'LANDSAT-8' },
  LANDSAT9: { id: 'LANDSAT-9', label: 'LANDSAT-9', collection: 'LANDSAT-9' },
  LANDSAT_MOSAIC_BI_MONTHLY: {
    id: 'landsat_mosaic',
    label: 'Landsat Mosaic (bi-monthly)',
    collection: 'opengeohub-landsat-bimonthly-mosaic-v1.0.1',
  },
  COMPLEMENTARY_DATA: { id: 'COMPLEMENTARY_DATA', label: 'Complementary Data' },
  MODIS_TERRA: { id: 'TERRA', label: 'TERRA', collection: 'TERRA' },
  MODIS_AQUA: { id: 'AQUA', label: 'AQUA', collection: 'AQUA' },
  MODIS_TERRAAQUA: { id: 'TERRAAQUA', label: 'TERRAAQUA', collection: 'TERRAAQUA' },
};

export {
  ODataEntity,
  ODataQueryOption,
  ODataFilterOperator,
  ODataValueTypeAttribute,
  OrderingDirection,
  ODataProductFileExtension,
  ODataProductTypeExtension,
  ODataCollections,
};
