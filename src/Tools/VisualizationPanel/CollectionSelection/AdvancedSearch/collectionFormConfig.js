import { hasRole } from '../../../../Auth/authHelpers';
import { FilterElement } from '../../../../api/OData/FilterElement';
import { ODataCollections, ODataFilterOperator } from '../../../../api/OData/ODataTypes';
import {
  AttributeNames,
  AttributeOnlineValues,
  AttributeOperationalModeValues,
  AttributeOrbitDirectionValues,
  AttributePlatformSerialIdentifierValues,
  AttributePolarisationChannelsValues,
  AttributeProcessingModeValues,
  AttributeTimelinessValues,
  AttributeProductClassValues,
  AttributeProductResolution,
  FormatedAttributeNames,
  ODataAttributes,
  AttributeDEMDatasetVersions,
  AttributeDEMDatasetsMap,
  AttributeS2ProductTypeValues,
  AttributeConsolidationPeriodValues,
  AttributeCountryCodeValues,
} from '../../../../api/OData/assets/attributes';
import { ACCESS_ROLES, EXPERT_ROLES } from '../../../../api/OData/assets/accessRoles';
import {
  createAcrossTrackIncidenceAngleFilter,
  createBiogeophysicalCloudCoverFilter,
  createBiogeophysicalProjectionGridFilter,
  createS1GRDResolutionFilter,
  getS5MaxAbsoluteOrbit,
} from './filters/AdditionalFilters.utils';
import { DefaultInput } from './filters/DefaultInput';
import { MultiSelectInput } from './filters/MultiSelectInput';
import { SearchableMultiSelectInput } from './filters/SearchableMultiSelectInput';
import { NumericInput } from './filters/NumericInput';
import { AcrossTrackIncidenceAngleTag } from './filters/CustomTags';
import {
  CDAS_LANDSAT_MOSAIC,
  CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION,
  CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
  CDSE_CCM_MR_THERMAL_LST_COLLECTION,
  S1_MONTHLY_MOSAIC_IW,
  S1_MONTHLY_MOSAIC_DH,
  COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
} from '../../../SearchPanel/dataSourceHandlers/dataSourceConstants';
import { STAC_COLLECTIONS } from '../../../../hooks/stacCollections';
import {
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_DLTC_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_FOREST_ADDITIONAL_SUPPORT_LAYER_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_BROADLEAVED_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_CONIFEROUS_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_100M_3YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
} from '../../../SearchPanel/dataSourceHandlers/CLMSVLCCSpecificConst';

export const collections = [
  {
    id: ODataCollections.S1.id,
    label: ODataCollections.S1.label,
    instruments: [
      {
        id: 'SAR',
        label: 'C-SAR',
        selected: true,
        productTypes: [
          { id: 'RAW', name: 'RAW', label: 'Level-0 RAW', customFilterQueryByProductType: true },
          { id: 'SLC', name: 'SLC', label: 'Level-1 SLC', customFilterQueryByProductType: true },
          {
            id: 'GRD',
            name: 'GRD',
            label: 'Level-1 GRD',
            customFilterQueryByProductType: true,
          },
          {
            id: 'GRD-COG',
            name: 'GRD-COG',
            label: 'Level-1 GRD COG',
            customFilterQueryByProductType: true,
          },
          { id: 'OCN', name: 'OCN', label: 'Level-2 OCN', customFilterQueryByProductType: true },
        ],
      },
      {
        id: 'S1ETAD',
        label: 'ETAD',
        supportsInstrumentName: false,
        productTypes: [
          { id: 'S1_ETA__AX', name: 'S1_ETA__AX', label: 'S1_ETA__AX', supportsGeometry: true },
          { id: 'S2_ETA__AX', name: 'S2_ETA__AX', label: 'S2_ETA__AX', supportsGeometry: true },
          { id: 'S3_ETA__AX', name: 'S3_ETA__AX', label: 'S3_ETA__AX', supportsGeometry: true },
          { id: 'S4_ETA__AX', name: 'S4_ETA__AX', label: 'S4_ETA__AX', supportsGeometry: true },
          { id: 'S5_ETA__AX', name: 'S5_ETA__AX', label: 'S5_ETA__AX', supportsGeometry: true },
          { id: 'S6_ETA__AX', name: 'S6_ETA__AX', label: 'S6_ETA__AX', supportsGeometry: true },
          { id: 'EW_ETA__AX', name: 'EW_ETA__AX', label: 'EW_ETA__AX', supportsGeometry: true },
          { id: 'IW_ETA__AX', name: 'IW_ETA__AX', label: 'IW_ETA__AX', supportsGeometry: true },
        ],
      },
      {
        id: 'AIS',
        label: 'AIS',
        hasAccess: ({ userToken }) =>
          hasRole(userToken, EXPERT_ROLES.S1C_COMMISSIONING) || hasRole(userToken, EXPERT_ROLES.S1_AIS_USER),
        productTypes: [
          {
            id: 'RAW',
            name: 'RAW',
            label: 'Level-0 RAW',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S1C_COMMISSIONING),
          },
          {
            id: 'AISAUX',
            name: 'AISAUX',
            label: 'AISAUX',
            supportsGeometry: false,
          },
        ],
      },
      {
        id: 'S1AuxiliaryFiles',
        label: 'Auxiliary Data File',
        supportsInstrumentName: false,
        productTypes: [
          { id: 'AUX_CAL', name: 'AUX_CAL', label: 'AUX_CAL', supportsGeometry: false },
          { id: 'AUX_INS', name: 'AUX_INS', label: 'AUX_INS', supportsGeometry: false },
          { id: 'AUX_ML2', name: 'AUX_ML2', label: 'AUX_ML2', supportsGeometry: false },
          { id: 'AUX_PP1', name: 'AUX_PP1', label: 'AUX_PP1', supportsGeometry: false },
          { id: 'AUX_PP2', name: 'AUX_PP2', label: 'AUX_PP2', supportsGeometry: false },
          { id: 'AUX_SCS', name: 'AUX_SCS', label: 'AUX_SCS', supportsGeometry: false },
          {
            id: 'AMH_ERRMAT',
            name: 'AMH_ERRMAT',
            label: 'AMH_ERRMAT',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S1_EXPERT),
          },
          {
            id: 'AMV_ERRMAT',
            name: 'AMV_ERRMAT',
            label: 'AMV_ERRMAT',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S1_EXPERT),
          },
          { id: 'AUX_GNSSRD', name: 'AUX_GNSSRD', label: 'AUX_GNSSRD', supportsGeometry: false },
          { id: 'AUX_MOEORB', name: 'AUX_MOEORB', label: 'AUX_MOEORB', supportsGeometry: false },
          { id: 'AUX_POEORB', name: 'AUX_POEORB', label: 'AUX_POEORB', supportsGeometry: false },
          { id: 'AUX_PREORB', name: 'AUX_PREORB', label: 'AUX_PREORB', supportsGeometry: false },
          { id: 'AUX_PROQUA', name: 'AUX_PROQUA', label: 'AUX_PROQUA', supportsGeometry: false },
          { id: 'AUX_RESORB', name: 'AUX_RESORB', label: 'AUX_RESORB', supportsGeometry: false },
        ],
      },
    ],
    supportsCloudCover: false,
    additionalFilters: [
      {
        id: AttributeNames.platformSerialIdentifier,
        render: MultiSelectInput,
        getOptions: () => [
          AttributePlatformSerialIdentifierValues.S1A,
          AttributePlatformSerialIdentifierValues.S1B,
          AttributePlatformSerialIdentifierValues.S1C,
          AttributePlatformSerialIdentifierValues.S1D,
        ],
      },
      {
        id: AttributeNames.orbitDirection,
        render: MultiSelectInput,
        getOptions: () => [AttributeOrbitDirectionValues.ASCENDING, AttributeOrbitDirectionValues.DESCENDING],
      },
      {
        id: AttributeNames.relativeOrbitNumber,
        render: NumericInput,
        type: 'integer',
        min: 1,
        max: 175,
        placeholder: '1-175',
      },
      {
        id: AttributeNames.operationalMode,
        render: MultiSelectInput,
        getOptions: () => [
          AttributeOperationalModeValues.SM,
          AttributeOperationalModeValues.IW,
          AttributeOperationalModeValues.EW,
          AttributeOperationalModeValues.WV,
        ],
      },
      {
        id: AttributeNames.swathIdentifier,
        render: DefaultInput,
        type: 'text',
        placeholder: 'Beam id',
      },
      {
        id: AttributeNames.polarisationChannels,
        render: MultiSelectInput,
        getOptions: () => [
          AttributePolarisationChannelsValues.HH,
          AttributePolarisationChannelsValues.VV,
          AttributePolarisationChannelsValues.VV_VH,
          AttributePolarisationChannelsValues.HH_HV,
        ],
      },
      {
        id: AttributeNames.online,
        title: 'Product availability',
        render: MultiSelectInput,
        filterElement: FilterElement.Expression,
        defaultValue: [AttributeOnlineValues.online],
        getOptions: () => [AttributeOnlineValues.online, AttributeOnlineValues.offline],
      },
      {
        id: AttributeNames.resolution,
        title: 'Resolution',
        render: MultiSelectInput,
        getOptions: () => [
          AttributeProductResolution.FULL,
          AttributeProductResolution.HIGH,
          AttributeProductResolution.MEDIUM,
        ],
        hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S1_EXPERT),
        filterElement: FilterElement.CustomFilter,
        customFilter: (key, value) => createS1GRDResolutionFilter(key, value),
      },
      {
        id: AttributeNames.productClass,
        title: 'Product class',
        render: MultiSelectInput,
        defaultValue: [AttributeProductClassValues.STANDARD],
        getOptions: () => [
          AttributeProductClassValues.STANDARD,
          AttributeProductClassValues.CALIBRATION,
          AttributeProductClassValues.NOISE,
          AttributeProductClassValues.ANNOTATON,
        ],
        hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S1_EXPERT),
      },
    ],
  },
  {
    id: ODataCollections.S2.id,
    label: ODataCollections.S2.label,
    instruments: [
      {
        id: 'MSI',
        label: 'MSI',
        selected: true,
        supportsCloudCover: true,
        productTypes: [
          {
            id: 'MSI_L1B_DS',
            name: 'L1B',
            label: 'L1B',
            productTypeIds: ['MSI_L1B_DS', 'MSI_L1B_GR'],
            customFilterQueryByProductType: true,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S2_EXPERT),
          },
          { id: 'S2MSI1C', name: 'L1C', label: 'L1C' },
          { id: 'S2MSI2A', name: 'L2A', label: 'L2A' },
          // temporarily disabled upon ESA request
          // { id: 'S2MSI2Ap', name: 'L2AP', label: 'L2AP' },
        ],
      },
      {
        id: 'S2AuxiliaryFiles',
        label: 'Auxiliary Data File',
        supportsInstrumentName: false,
        productTypes: [
          { id: 'AUX_GNSSRD', name: 'AUX_GNSSRD', label: 'AUX_GNSSRD', supportsGeometry: false },
          { id: 'AUX_POEORB', name: 'AUX_POEORB', label: 'AUX_POEORB', supportsGeometry: false },
          { id: 'AUX_PROQUA', name: 'AUX_PROQUA', label: 'AUX_PROQUA', supportsGeometry: false },
          { id: 'AUX_UT1UTC', name: 'AUX_UT1UTC', label: 'AUX_UT1UTC', supportsGeometry: false },
          { id: 'GIP_ATMSAD', name: 'GIP_ATMSAD', label: 'GIP_ATMSAD', supportsGeometry: false },
          { id: 'GIP_CONVER', name: 'GIP_CONVER', label: 'GIP_CONVER', supportsGeometry: false },
          { id: 'GIP_DATATI', name: 'GIP_DATATI', label: 'GIP_DATATI', supportsGeometry: false },
          { id: 'GIP_G2PARA', name: 'GIP_G2PARA', label: 'GIP_G2PARA', supportsGeometry: false },
          { id: 'GIP_INTDET', name: 'GIP_INTDET', label: 'GIP_INTDET', supportsGeometry: false },
          { id: 'GIP_JP2KPA', name: 'GIP_JP2KPA', label: 'GIP_JP2KPA', supportsGeometry: false },
          { id: 'GIP_OLQCPA', name: 'GIP_OLQCPA', label: 'GIP_OLQCPA', supportsGeometry: false },
          { id: 'GIP_R2ABCA', name: 'GIP_R2ABCA', label: 'GIP_R2ABCA', supportsGeometry: false },
          { id: 'GIP_R2DEPI', name: 'GIP_R2DEPI', label: 'GIP_R2DEPI', supportsGeometry: false },
          // one entry for all GIP_R2EQOG_B01..B12 and GIP_R2EQOG_B8A products (matched by name contains)
          { id: 'GIP_R2EQOG', name: 'GIP_R2EQOG', label: 'GIP_R2EQOG', supportsGeometry: false },
          { id: 'GIP_R2NOMO', name: 'GIP_R2NOMO', label: 'GIP_R2NOMO', supportsGeometry: false },
          { id: 'GIP_SPAMOD', name: 'GIP_SPAMOD', label: 'GIP_SPAMOD', supportsGeometry: false },
          // one entry for all GIP_VIEDIR_B01..B12 and GIP_VIEDIR_B8A products (matched by name contains)
          { id: 'GIP_VIEDIR', name: 'GIP_VIEDIR', label: 'GIP_VIEDIR', supportsGeometry: false },
        ],
      },
    ],
    supportsCloudCover: false,
    additionalFilters: [
      {
        id: AttributeNames.platformSerialIdentifier,
        render: MultiSelectInput,
        getOptions: () => [
          AttributePlatformSerialIdentifierValues.S2A,
          AttributePlatformSerialIdentifierValues.S2B,
          AttributePlatformSerialIdentifierValues.S2C,
        ],
      },
      {
        id: AttributeNames.relativeOrbitNumber,
        render: NumericInput,
        type: 'integer',
        min: 1,
        max: 143,
        placeholder: '1-143',
      },
      {
        id: AttributeNames.productType,
        render: MultiSelectInput,
        getOptions: () => [AttributeS2ProductTypeValues.MSI_L1B_GR, AttributeS2ProductTypeValues.MSI_L1B_DS],
        hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S2_EXPERT),
      },
      {
        id: AttributeNames.online,
        render: MultiSelectInput,
        filterElement: FilterElement.Expression,
        defaultValue: [AttributeOnlineValues.online],
        getOptions: () => [AttributeOnlineValues.online, AttributeOnlineValues.offline],
      },
    ],
  },

  {
    id: ODataCollections.S3.id,
    label: ODataCollections.S3.label,
    instruments: [
      {
        id: 'OLCI',
        label: 'OLCI',
        productTypes: [
          {
            id: 'OL_0_CR0___',
            name: 'OL_0_CR0___',
            label: 'Level-0 CR0',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          {
            id: 'OL_0_CR1___',
            name: 'OL_0_CR1___',
            label: 'Level-0 CR1',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          {
            id: 'OL_0_EFR___',
            name: 'OL_0_EFR___',
            label: 'Level-0 EFR',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          { id: 'OL_1_EFR___', name: 'OL_1_EFR___', label: 'Level-1 EFR' },
          { id: 'OL_1_ERR___', name: 'OL_1_ERR___', label: 'Level-1 ERR' },
          {
            id: 'OL_1_RAC___',
            name: 'OL_1_RAC___',
            label: 'Level-1 RAC',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          {
            id: 'OL_1_SPC___',
            name: 'OL_1_SPC___',
            label: 'Level-1 SPC',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          { id: 'OL_2_LFR___', name: 'OL_2_LFR___', label: 'Level-2 LFR' },
          { id: 'OL_2_LRR___', name: 'OL_2_LRR___', label: 'Level-2 LRR' },
          { id: 'OL_2_WFR___', name: 'OL_2_WFR___', label: 'Level-2 WFR' },
          { id: 'OL_2_WRR___', name: 'OL_2_WRR___', label: 'Level-2 WRR' },
        ],
      },
      {
        id: 'SRAL',
        label: 'SRAL',
        productTypes: [
          {
            id: 'SR_0_CAL___',
            name: 'SR_0_CAL___',
            label: 'Level-0 CAL',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          {
            id: 'SR_0_SRA___',
            name: 'SR_0_SRA___',
            label: 'Level-0 SRA',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          {
            id: 'SR_1_CAL___',
            name: 'SR_1_CAL___',
            label: 'Level-1 CAL',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          {
            id: 'SR_1_LAN_RD',
            name: 'SR_1_LAN_RD',
            label: 'Level-1 LAN_RD',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          { id: 'SR_1_SRA___', name: 'SR_1_SRA___', label: 'Level-1 SRA' },
          { id: 'SR_1_SRA_A_', name: 'SR_1_SRA_A_', label: 'Level-1 SRA_A' },
          { id: 'SR_2_LAN___', name: 'SR_2_LAN___', label: 'Level-2 LAN' },
          { id: 'SR_2_LAN_HY', name: 'SR_2_LAN_HY', label: 'Level-2 LAN_HY' },
          { id: 'SR_2_LAN_LI', name: 'SR_2_LAN_LI', label: 'Level-2 LAN_LI' },
          { id: 'SR_2_LAN_SI', name: 'SR_2_LAN_SI', label: 'Level-2 LAN_SI' },
          { id: 'SR_2_WAT___', name: 'SR_2_WAT___', label: 'Level-2 WAT' },
        ],
      },
      {
        id: 'SLSTR',
        label: 'SLSTR',
        supportsCloudCover: false,
        productTypes: [
          {
            id: 'SL_0_SLT___',
            name: 'SL_0_SLT___',
            label: 'Level-0 SLT',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          { id: 'SL_1_RBT___', name: 'SL_1_RBT___', label: 'Level-1 RBT' },
          { id: 'SL_2_AOD___', name: 'SL_2_AOD___', label: 'Level-2 AOD' },
          { id: 'SL_2_FRP___', name: 'SL_2_FRP___', label: 'Level-2 FRP' },
          { id: 'SL_2_LST___', name: 'SL_2_LST___', label: 'Level-2 LST' },
          { id: 'SL_2_WST___', name: 'SL_2_WST___', label: 'Level-2 WST' },
        ],
      },
      {
        id: 'SYNERGY',
        label: 'SYNERGY',
        supportsCloudCover: false,
        productTypes: [
          {
            id: 'SY_1_MISR__',
            name: 'SY_1_MISR__',
            label: 'Level-1 MISR',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          { id: 'SY_2_AOD___', name: 'SY_2_AOD___', label: 'Level-2 SY_AOD' },
          { id: 'SY_2_SYN___', name: 'SY_2_SYN___', label: 'Level-2 SY_SYN' },
          { id: 'SY_2_V10___', name: 'SY_2_V10___', label: 'Level-2 SY_V10' },
          {
            id: 'SY_2_VGK___',
            name: 'SY_2_VGK___',
            label: 'Level-2 VGK',
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
          },
          { id: 'SY_2_VG1___', name: 'SY_2_VG1___', label: 'Level-2 SY_VG1' },
          { id: 'SY_2_VGP___', name: 'SY_2_VGP___', label: 'Level-2 SY_VGP' },
        ],
      },
      {
        id: 'DORIS',
        label: 'DORIS',
        supportsCloudCover: false,
        productTypes: [
          {
            id: 'DO_0_DOP___',
            name: 'DO_0_DOP___',
            label: 'Level-0 DOP',
            productTypeIds: ['DO_0_DOP___', 'DO_0_DOP____PRIVATE'],
          },
          {
            id: 'DO_0_NAV___',
            name: 'DO_0_NAV___',
            label: 'Level-0 NAV',
            productTypeIds: ['DO_0_NAV___', 'DO_0_NAV____PRIVATE'],
          },
        ],
        hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
      },
      {
        id: 'GNSS',
        label: 'GNSS',
        supportsCloudCover: false,
        productTypes: [
          {
            id: 'GN_0_GNS',
            name: 'GN_0_GNS',
            label: 'Level-0 GNS',
            productTypeIds: ['GN_0_GNS', 'GN_0_GNS____PRIVATE'],
          },
        ],
        hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
      },
      {
        id: 'NAVATT',
        label: 'NAVATT',
        supportsCloudCover: false,
        productTypes: [
          {
            id: 'TM_0_NAT',
            name: 'TM_0_NAT',
            label: 'Level-0 NAT',
            productTypeIds: ['TM_0_NAT', 'TM_0_NAT____PRIVATE'],
          },
        ],
        hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
      },
      {
        id: 'MWR',
        label: 'MWR',
        supportsCloudCover: false,
        productTypes: [
          { id: 'MW_0_MWR___', name: 'MW_0_MWR___', label: 'Level-0 MWR' },
          { id: 'MW_1_CAL___', name: 'MW_1_CAL___', label: 'Level-1 CAL' },
          { id: 'MW_1_MWR___', name: 'MW_1_MWR___', label: 'Level-1 MWR' },
        ],
        hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING),
      },
      {
        id: 'Demo Products',
        label: 'Demo Products',
        supportsInstrumentName: false,
        supportsCloudCover: false,
        groups: [
          {
            id: 'Demo Products SRAL',
            label: 'SRAL',
            productTypes: [
              {
                id: 'SR_2_TDP_HY',
                name: 'SR_2_TDP_HY',
                label: 'Level-2 TDP_HY',
                customFilterExpression: FilterElement.Attribute(
                  ODataAttributes.productType,
                  ODataFilterOperator.eq,
                  'SR_2_TDP_HY',
                ),
              },
              {
                id: 'SR_2_TDP_LI',
                name: 'SR_2_TDP_LI',
                label: 'Level-2 TDP_LI',
                customFilterExpression: FilterElement.Attribute(
                  ODataAttributes.productType,
                  ODataFilterOperator.eq,
                  'SR_2_TDP_LI',
                ),
              },
            ],
          },
        ],
      },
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
          { id: 'AUX_GNSSRD', name: 'AUX_GNSSRD', label: 'AUX_GNSSRD', supportsGeometry: false },
          { id: 'AUX_MOEORB', name: 'AUX_MOEORB', label: 'AUX_MOEORB', supportsGeometry: false },
          { id: 'AUX_POEORB', name: 'AUX_POEORB', label: 'AUX_POEORB', supportsGeometry: false },
          { id: 'AUX_PROQUA', name: 'AUX_PROQUA', label: 'AUX_PROQUA', supportsGeometry: false },
          { id: 'AUX_PRCPTF', name: 'AUX_PRCPTF', label: 'AUX_PRCPTF', supportsGeometry: false },
          { id: 'SR___MDO_AX', name: 'SR___MDO_AX', label: 'SR___MDO_AX', supportsGeometry: false },
          { id: 'SR___POE_AX', name: 'SR___POE_AX', label: 'SR___POE_AX', supportsGeometry: false },
          { id: 'SR___ROE_AX', name: 'SR___ROE_AX', label: 'SR___ROE_AX', supportsGeometry: false },
        ],
      },
    ],
    supportsCloudCover: false,
    additionalFilters: [
      {
        id: AttributeNames.timeliness,
        render: MultiSelectInput,
        getOptions: () => [
          AttributeTimelinessValues.NR,
          AttributeTimelinessValues.ST,
          AttributeTimelinessValues.NT,
        ],
      },
      {
        id: AttributeNames.platformSerialIdentifier,
        render: MultiSelectInput,
        getOptions: ({ userToken }) => [
          AttributePlatformSerialIdentifierValues.S3A,
          AttributePlatformSerialIdentifierValues.S3B,
          ...(hasRole(userToken, EXPERT_ROLES.S3C_COMMISSIONING)
            ? [AttributePlatformSerialIdentifierValues.S3C]
            : []),
        ],
      },
      {
        id: AttributeNames.orbitDirection,
        render: MultiSelectInput,
        getOptions: () => [AttributeOrbitDirectionValues.ASCENDING, AttributeOrbitDirectionValues.DESCENDING],
      },
      {
        id: AttributeNames.relativeOrbitNumber,
        render: NumericInput,
        type: 'integer',
        min: 1,
        max: 442,
        placeholder: '1-442',
      },
    ],
  },
  {
    id: ODataCollections.S5P.id,
    label: ODataCollections.S5P.label,
    instruments: [
      {
        id: 'TROPOMI',
        label: 'TROPOMI',
        selected: true,
        productTypes: [
          { id: 'L1B_RA_BD1', name: 'L1B_RA_BD1', label: 'Level-1 RA_BD1' },
          { id: 'L1B_RA_BD2', name: 'L1B_RA_BD2', label: 'Level-1 RA_BD2' },
          { id: 'L1B_RA_BD3', name: 'L1B_RA_BD3', label: 'Level-1 RA_BD3' },
          { id: 'L1B_RA_BD4', name: 'L1B_RA_BD4', label: 'Level-1 RA_BD4' },
          { id: 'L1B_RA_BD5', name: 'L1B_RA_BD5', label: 'Level-1 RA_BD5' },
          { id: 'L1B_RA_BD6', name: 'L1B_RA_BD6', label: 'Level-1 RA_BD6' },
          { id: 'L1B_RA_BD7', name: 'L1B_RA_BD7', label: 'Level-1 RA_BD7' },
          { id: 'L1B_RA_BD8', name: 'L1B_RA_BD8', label: 'Level-1 RA_BD8' },
          { id: 'L1B_IR_SIR', name: 'L1B_IR_SIR', label: 'Level-1 IR_SIR', supportsGeometry: false },
          { id: 'L1B_IR_UVN', name: 'L1B_IR_UVN', label: 'Level-1 IR_UVN', supportsGeometry: false },
          { id: 'L2__AER_AI', name: 'L2__AER_AI', label: 'Level-2 AER_AI' },
          { id: 'L2__AER_LH', name: 'L2__AER_LH', label: 'Level-2 AER_LH' },
          { id: 'L2__CH4___', name: 'L2__CH4___', label: 'Level-2 CH4' },
          { id: 'L2__CLOUD_', name: 'L2__CLOUD_', label: 'Level-2 CLOUD' },
          { id: 'L2__CO____', name: 'L2__CO____', label: 'Level-2 CO' },
          { id: 'L2__HCHO__', name: 'L2__HCHO__', label: 'Level-2 HCHO' },
          { id: 'L2__NO2___', name: 'L2__NO2___', label: 'Level-2 NO2' },
          { id: 'L2__NP_BD3', name: 'L2__NP_BD3', label: 'Level-2 NP_BD3' },
          { id: 'L2__NP_BD6', name: 'L2__NP_BD6', label: 'Level-2 NP_BD6' },
          { id: 'L2__NP_BD7', name: 'L2__NP_BD7', label: 'Level-2 NP_BD7' },
          { id: 'L2__O3____', name: 'L2__O3____', label: 'Level-2 O3' },
          { id: 'L2__O3_TCL', name: 'L2__O3_TCL', label: 'Level-2 O3_TCL', supportsGeometry: false },
          { id: 'L2__O3__PR', name: 'L2__O3__PR', label: 'Level-2 O3__PR' },
          { id: 'L2__SO2___', name: 'L2__SO2___', label: 'Level-2 SO2' },
        ],
      },
      {
        id: 'Complementary',
        label: 'Complementary',
        supportsInstrumentName: false,
        supportsCloudCover: false,
        productTypes: [
          {
            id: 'L2__AER_OT',
            name: 'L2__AER_OT',
            label: 'L2__AER_OT',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2__AER_OT',
            ),
          },
          {
            id: 'L2__BRO___',
            name: 'L2__BRO___',
            label: 'L2__BRO___',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2__BRO___',
            ),
          },
          {
            id: 'L2B_SIF___',
            name: 'L2B_SIF___',
            label: 'L2B_SIF___',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2B_SIF___',
            ),
          },
          {
            id: 'L2__CHOCHO',
            name: 'L2__CHOCHO',
            label: 'L2__CHOCHO',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2__CHOCHO',
            ),
          },
          {
            id: 'L2__FRESCO',
            name: 'L2__FRESCO',
            label: 'L2__FRESCO',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2__FRESCO',
            ),
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S5P_EXPERT),
          },
          {
            id: 'L2__OCLO__',
            name: 'L2__OCLO__',
            label: 'L2__OCLO__',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2__OCLO__',
            ),
          },
          {
            id: 'L2__SIF___',
            name: 'L2__SIF___',
            label: 'L2__SIF___',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2__SIF___',
            ),
          },
          {
            id: 'L2__TCWV__',
            name: 'L2__TCWV__',
            label: 'L2__TCWV__',
            customFilterExpression: FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'L2__TCWV__',
            ),
          },
        ],
      },
      {
        id: 'S5PAuxiliaryFiles',
        label: 'Auxiliary Data File',
        supportsInstrumentName: false,
        productTypes: [
          {
            id: 'AUX_CTMANA',
            name: 'AUX_CTMANA',
            label: 'AUX_CTMANA',
            supportsGeometry: false,
          },
          {
            id: 'AUX_CTMCH4',
            name: 'AUX_CTMCH4',
            label: 'AUX_CTMCH4',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S5P_EXPERT),
          },
          {
            id: 'AUX_CTMFCT',
            name: 'AUX_CTMFCT',
            label: 'AUX_CTMFCT',
            supportsGeometry: false,
          },
          {
            id: 'AUX_CTM_CO',
            name: 'AUX_CTM_CO',
            label: 'AUX_CTM_CO',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S5P_EXPERT),
          },
          {
            id: 'AUX_MET_2D',
            name: 'AUX_MET_2D',
            label: 'AUX_MET_2D',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S5P_EXPERT),
          },
          {
            id: 'AUX_MET_QP',
            name: 'AUX_MET_QP',
            label: 'AUX_MET_QP',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S5P_EXPERT),
          },
          {
            id: 'AUX_MET_TP',
            name: 'AUX_MET_TP',
            label: 'AUX_MET_TP',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S5P_EXPERT),
          },
          {
            id: 'NISE',
            name: 'NISE',
            label: 'AUX_NISE',
            supportsGeometry: false,
            hasAccess: ({ userToken }) => hasRole(userToken, EXPERT_ROLES.S5P_EXPERT),
          },
          { id: 'AUXDEM', name: 'AUXDEM', label: 'AUXDEM' },
        ],
      },
    ],
    supportsCloudCover: false,
    additionalFilters: [
      {
        id: AttributeNames.processingMode,
        render: MultiSelectInput,
        getOptions: () => [
          AttributeProcessingModeValues.NRTI,
          AttributeProcessingModeValues.OFFL,
          AttributeProcessingModeValues.RPRO,
        ],
      },
      {
        id: AttributeNames.orbitNumber,
        render: NumericInput,
        type: 'integer',
        min: 1,
        max: () => getS5MaxAbsoluteOrbit(),
        placeholder: () => `1-${getS5MaxAbsoluteOrbit()}`,
      },
    ],
  },
  {
    id: ODataCollections.S6.id,
    label: ODataCollections.S6.label,
    instruments: [
      {
        id: 'S6AuxiliaryFiles',
        label: 'Auxiliary Data File',
        supportsInstrumentName: false,
        supportsStacSearch: true,
        // Each aux product type lives in its own STAC collection, so the instrument searches all of
        // them and the product:type filter narrows the search back down to what was ticked.
        productTypes: [
          {
            id: 'AUX_COMB__',
            name: 'AUX_COMB__',
            label: 'AUX_COMB',
            supportsGeometry: false,
            collectionName: STAC_COLLECTIONS.SENTINEL_6_AUX_COMB,
          },
          {
            id: 'AUX_GNSSRD',
            name: 'AUX_GNSSRD',
            label: 'AUX_GNSSRD',
            supportsGeometry: false,
            collectionName: STAC_COLLECTIONS.SENTINEL_6_AUX_GNSSRD,
          },
          {
            id: 'AUX_PROQUA',
            name: 'AUX_PROQUA',
            label: 'AUX_PROQUA',
            supportsGeometry: false,
            collectionName: STAC_COLLECTIONS.SENTINEL_6_AUX_PROQUA,
          },
          {
            id: 'AX____MOED_AX',
            name: 'AX____MOED_AX',
            label: 'AX____MOED_AX',
            supportsGeometry: false,
            collectionName: STAC_COLLECTIONS.SENTINEL_6_AUX_MOED,
          },
          {
            id: 'AX____POE__AX',
            name: 'AX____POE__AX',
            label: 'AX____POE__AX',
            supportsGeometry: false,
            collectionName: STAC_COLLECTIONS.SENTINEL_6_AUX_POE,
          },
          {
            id: 'AX____ROE__AX',
            name: 'AX____ROE__AX',
            label: 'AX____ROE__AX',
            supportsGeometry: false,
            collectionName: STAC_COLLECTIONS.SENTINEL_6_AUX_ROE,
          },
        ],
      },
    ],
    supportsCloudCover: false,
  },
  {
    id: ODataCollections.OPTICAL.id,
    label: ODataCollections.OPTICAL.label,
    collectionName: ODataCollections.OPTICAL.collection,
    instruments: [
      {
        id: 'VHR_EUROPE',
        label: 'VHR Europe',
        selected: true,
        supportsInstrumentName: false,
        productTypes: [
          {
            id: 'DWH_MG2b_CORE_03',
            label: 'VHR Europe (2011–2013)',
            customFilterQueryByDatasetFull: true,
          },
          {
            id: 'VHR_IMAGE_2015',
            label: 'VHR Europe (2014–2016)',
            customFilterQueryByDatasetFull: true,
          },
          {
            id: 'VHR_IMAGE_2018',
            label: 'VHR Europe (2017–2019)',
            customFilterQueryByDatasetFull: true,
            productTypeIds: ['VHR_IMAGE_2018', 'VHR_IMAGE_2018_ENHANCED'],
          },
          {
            id: 'VHR_IMAGE_2021',
            label: 'VHR Europe (2020–2022)',
            customFilterQueryByDatasetFull: true,
          },
          {
            id: 'VHR_IMAGE_2024',
            label: 'VHR Europe (2023–2025)',
            customFilterQueryByDatasetFull: true,
          },
          {
            id: 'DEM_VHR_2018',
            label: 'VHR DEM (2018)',
            customFilterQueryByDatasetFull: true,
          },
        ],
        supportsCloudCover: true,
      },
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
        supportsCloudCover: true,
      },
      {
        id: 'VHR_URBAN_ATLAS',
        label: ' VHR Urban Atlas',
        supportsInstrumentName: false,
        productTypes: [
          {
            id: 'DAP_MG2b_01',
            label: 'VHR Urban Atlas (2006, 2009)',
            customFilterQueryByDatasetFull: true,
            productTypeIds: ['DAP_MG2b_01', 'DAP_MG2b_02'],
          },
          {
            id: 'VHR1-2_Urban_Atlas_2012',
            label: 'VHR Urban Atlas (2011–2013)',
            customFilterQueryByDatasetFull: true,
          },
        ],
        supportsCloudCover: true,
      },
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
            id: 'DWH_MG2_CORE_01',
            label: 'HR Europe (2011–2013)',
            customFilterQueryByDatasetFull: true,
          },
          {
            id: 'HR_IMAGE_2015',
            label: 'HR Europe (2014–2015)',
            customFilterQueryByDatasetFull: true,
          },
          {
            id: 'EUR_HR2_MULTITEMP',
            label: 'HR Europe Monthly (Apr–Oct 2015)',
            customFilterQueryByDatasetFull: true,
          },
        ],
        supportsCloudCover: true,
      },
      {
        id: 'MR_EUROPE',
        label: 'MR Europe',
        supportsInstrumentName: false,
        productTypes: [
          {
            id: 'MR_IMAGE_2015',
            label: 'MR Europe Monthly (Mar–Oct 2014)',
            customFilterQueryByDatasetFull: true,
          },
          {
            id: 'DWH_MG2-3_CORE_08',
            label: 'MR Europe Monthly (2011–2012)',
            customFilterQueryByDatasetFull: true,
          },
        ],
        supportsCloudCover: true,
      },
    ],
    additionalFilters: [
      {
        id: AttributeNames.eopIdentifier,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.eopIdentifier(),
      },
      {
        id: AttributeNames.platformShortName,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.platformShortName(),
      },
      {
        id: AttributeNames.platformName,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.platformName(),
      },
      {
        id: AttributeNames.dataset,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.dataset(),
      },
      {
        id: AttributeNames.productType,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.productType(),
      },
      {
        id: AttributeNames.acrossTrackIncidenceAngle,
        render: NumericInput,
        type: 'float',
        min: -180,
        max: 180,
        placeholder: '-180 - 180',
        filterElement: FilterElement.CustomFilter,
        customFilter: (key, value) => createAcrossTrackIncidenceAngleFilter(key, value),
        customTag: AcrossTrackIncidenceAngleTag,
      },
    ],
  },
  {
    id: ODataCollections.CCM_SAR.id,
    label: ODataCollections.CCM_SAR.label,
    collectionName: ODataCollections.CCM_SAR.collection,
    instruments: [
      {
        id: 'HR-MR',
        label: 'HR-MR Sea Ice Monitoring',
        supportsInstrumentName: false,
        supportsCloudCover: false,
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
    additionalFilters: [
      {
        id: AttributeNames.eopIdentifier,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.eopIdentifier(),
      },
      {
        id: AttributeNames.platformShortName,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.platformShortName(),
      },
      {
        id: AttributeNames.platformName,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.platformName(),
      },
      {
        id: AttributeNames.dataset,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.dataset(),
      },
      {
        id: AttributeNames.productType,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.productType(),
      },
    ],
  },
  {
    id: ODataCollections.CCM_THERMAL.id,
    label: ODataCollections.CCM_THERMAL.label,
    type: 'collection',
    supportsCloudCover: false,
    hasAccess: ({ userToken }) => hasRole(userToken, ACCESS_ROLES.ORORATECH_CCM),
    instruments: [
      {
        id: 'MR',
        label: 'MR',
        supportsInstrumentName: false,
        supportsStacSearch: true,
        collectionName: STAC_COLLECTIONS.CCM_THERMAL_LST_MR,
        productTypes: [
          {
            id: 'IR1_LST_L2',
            name: 'IR1_LST_L2',
            label: 'Level-2 LST',
            datasetId: CDSE_CCM_MR_THERMAL_LST_COLLECTION,
          },
        ],
      },
    ],
  },
  {
    id: ODataCollections.CCM_HYPERSPECTRAL.id,
    label: ODataCollections.CCM_HYPERSPECTRAL.label,
    type: 'collection',
    supportsCloudCover: false,
    hasAccess: ({ userToken }) => hasRole(userToken, ACCESS_ROLES.KUVASPACE_CCM),
    instruments: [
      {
        id: 'HR',
        label: 'HR',
        supportsInstrumentName: false,
        supportsStacSearch: true,
        collectionName: STAC_COLLECTIONS.CCM_HYPERSPECTRAL_REF_HR,
        productTypes: [
          {
            id: 'HSI_SCA_L2',
            name: 'HSI_SCA_L2',
            label: 'L2A',
            datasetId: CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
          },
          {
            // No L1C visualization collection: L1C scenes are visualized from the L2A (Hyperfield)
            // collection. L2A stays first, so dataset -> product type lookups resolve to it. Not from
            // HR Landcover, which only holds land cover maps for a few dates (issue #1385).
            id: 'HSI_SCA_L1',
            name: 'HSI_SCA_L1',
            label: 'L1C',
            datasetId: CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
          },
        ],
      },
      {
        // Airborne (HySpex) data. Same product type as HR, but its own STAC collection.
        id: 'VHR',
        label: 'VHR',
        supportsInstrumentName: false,
        supportsStacSearch: true,
        collectionName: STAC_COLLECTIONS.CCM_HYPERSPECTRAL_REF_VHR,
        productTypes: [
          {
            id: 'HSI_SCA_L2',
            name: 'HSI_SCA_L2',
            label: 'L2',
            datasetId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION,
          },
        ],
      },
    ],
  },
  {
    id: ODataCollections.DEM.id,
    label: ODataCollections.DEM.label,
    collectionName: ODataCollections.DEM.collection,
    supportsCloudCover: false,
    instruments: [
      {
        id: 'open',
        label: 'Global Coverage',
        supportsInstrumentName: false,
        productTypes: [
          {
            id: 'COP-DEM_GLO-30-DGED',
            label: 'COP-DEM_GLO-30-DGED',
            customFilterQueryByDatasetFull: true,
            productTypes: [],
          },
          {
            id: 'COP-DEM_GLO-30-DTED',
            label: 'COP-DEM_GLO-30-DTED',
            customFilterQueryByDatasetFull: true,
            productTypes: [],
          },
          {
            id: 'COP-DEM_GLO-90-DGED',
            label: 'COP-DEM_GLO-90-DGED',
            customFilterQueryByDatasetFull: true,
            productTypes: [],
          },
          {
            id: 'COP-DEM_GLO-90-DTED',
            label: 'COP-DEM_GLO-90-DTED',
            customFilterQueryByDatasetFull: true,
            productTypes: [],
          },
        ],
      },
      {
        id: 'restricted',
        label: 'EEA Coverage',
        supportsInstrumentName: false,
        productTypes: [
          {
            id: 'COP-DEM_EEA-10-DGED',
            label: 'COP-DEM_EEA-10-DGED',
            customFilterQueryByDatasetFull: true,
            productTypes: [],
          },
          {
            id: 'COP-DEM_EEA-10-INSP',
            label: 'COP-DEM_EEA-10-INSP',
            customFilterQueryByDatasetFull: true,
            productTypes: [],
          },
        ],
      },
    ],
    additionalFilters: [
      {
        id: AttributeNames.eopIdentifier,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.eopIdentifier(),
      },
      {
        id: AttributeNames.deliveryId,
        render: MultiSelectInput,
        defaultValue: AttributeDEMDatasetVersions.slice(-1),
        getOptions: () => AttributeDEMDatasetVersions,
        selectionLimit: 5,
        preProcessFilters: (filters) => {
          return filters.flatMap((filter) => {
            return AttributeDEMDatasetsMap.flatMap((dataset) => {
              return dataset.productTypes.map((productType) => ({
                value: `${productType.id}/${filter.value}`,
              }));
            });
          });
        },
      },
      {
        id: AttributeNames.gridId,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.gridId(),
      },
    ],
  },
  {
    id: ODataCollections.GLOBAL_MOSAICS.id,
    label: ODataCollections.GLOBAL_MOSAICS.label,
    type: 'collection',
    supportsCloudCover: false,
    instruments: [
      {
        id: 'S1Mosaics',
        label: 'Sentinel-1',
        supportsInstrumentName: false,
        supportsStacSearch: true,
        collectionName: STAC_COLLECTIONS.SENTINEL_1_GLOBAL_MOSAICS,
        productTypes: [
          {
            id: 'S1SAR_L3_IW_MCM',
            name: 'S1SAR_L3_IW_MCM',
            label: 'IW Monthly Mosaics',
            datasetId: S1_MONTHLY_MOSAIC_IW,
          },
          {
            id: 'S1SAR_L3_DH_MCM',
            name: 'S1SAR_L3_DH_MCM',
            label: 'DH Monthly Mosaics',
            datasetId: S1_MONTHLY_MOSAIC_DH,
          },
        ],
      },
      {
        id: 'S2Mosaics',
        label: 'Sentinel-2',
        supportsInstrumentName: false,
        supportsStacSearch: true,
        collectionName: STAC_COLLECTIONS.SENTINEL_2_GLOBAL_MOSAICS,
        productTypes: [
          {
            id: 'S2MSI_L3__MCQ',
            name: 'Quarterly Mosaics',
            label: 'Quarterly Mosaics',
            datasetId: COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
          },
        ],
      },
    ],
  },
];

// A single group node wrapping all complementary-data collections (Landsat-8/9, Landsat
// Mosaic, MODIS, ...) under one "Complementary Data" entry in the sidebar. Not a flat list
// like `collections` above - pushed as one node into recursiveCollections below, so any
// collection nested here is one level deeper than a top-level entry in `collections`.
export const complementaryDataGroup = {
  id: ODataCollections.COMPLEMENTARY_DATA.id,
  label: ODataCollections.COMPLEMENTARY_DATA.label,
  type: 'group',
  items: [
    {
      id: ODataCollections.LANDSAT8.id,
      label: ODataCollections.LANDSAT8.label,
      collectionName: ODataCollections.LANDSAT8.collection,
      type: 'collection',
      items: [
        {
          id: 'OLI_TIRS',
          label: 'OLI_TIRS',
          type: 'instrument',
          items: [
            {
              id: 'L1TP',
              name: 'L1TP',
              label: 'L1TP',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'L1GT',
              name: 'L1GT',
              label: 'L1GT',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
        {
          id: 'OLI',
          label: 'OLI',
          type: 'instrument',
          items: [
            {
              id: 'L1TP',
              name: 'L1TP',
              label: 'L1TP',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'L1GT',
              name: 'L1GT',
              label: 'L1GT',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
        {
          id: 'TIRS',
          label: 'TIRS',
          type: 'instrument',
          items: [
            {
              id: 'L1GT',
              name: 'L1GT',
              label: 'L1GT',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
      ],
      // additionalFilters: [],
      supportsCloudCover: false,
    },
    {
      id: ODataCollections.LANDSAT9.id,
      label: ODataCollections.LANDSAT9.label,
      collectionName: ODataCollections.LANDSAT9.collection,
      type: 'collection',
      items: [
        {
          id: 'OLI_TIRS',
          label: 'OLI_TIRS',
          type: 'instrument',
          items: [
            {
              id: 'L1TP',
              name: 'L1TP',
              label: 'L1TP',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'L1GT',
              name: 'L1GT',
              label: 'L1GT',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
        {
          id: 'OLI',
          label: 'OLI',
          type: 'instrument',
          items: [
            {
              id: 'L1TP',
              name: 'L1TP',
              label: 'L1TP',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'L1GT',
              name: 'L1GT',
              label: 'L1GT',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
        {
          id: 'TIRS',
          label: 'TIRS',
          type: 'instrument',
          items: [
            {
              id: 'L1GT',
              name: 'L1GT',
              label: 'L1GT',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
      ],
      // additionalFilters: [],
      supportsCloudCover: false,
    },
    {
      id: ODataCollections.LANDSAT_MOSAIC_BI_MONTHLY.id,
      label: ODataCollections.LANDSAT_MOSAIC_BI_MONTHLY.label,
      collectionName: ODataCollections.LANDSAT_MOSAIC_BI_MONTHLY.collection,
      type: 'collection',
      hideChildren: true,
      items: [
        {
          id: 'landsat_mosaic',
          label: 'landsat_mosaic',
          type: 'productType',
          items: [],
        },
      ],
      // additionalFilters: [],
      supportsCloudCover: false,
      supportsStacSearch: true,
      datasetId: CDAS_LANDSAT_MOSAIC,
    },
    {
      id: ODataCollections.MODIS_TERRA.id,
      label: ODataCollections.MODIS_TERRA.label,
      collectionName: ODataCollections.MODIS_TERRA.collection,
      type: 'collection',
      supportsCloudCover: false,
      items: [
        {
          id: 'MODIS',
          label: 'MODIS',
          type: 'instrument',
          items: [
            {
              id: 'MOD17A2H.061',
              name: 'MOD17A2H.061',
              label: 'Gross Primary Productivity 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD17A2HGF.061',
              name: 'MOD17A2HGF.061',
              label: 'Gross Primary Productivity Gap-Filled 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD11A1.061',
              name: 'MOD11A1.061',
              label: 'Land Surface Temperature/Emissivity Daily Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD11A2.061',
              name: 'MOD11A2.061',
              label: 'Land Surface Temperature/Emissivity 8-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD21A2.061',
              name: 'MOD21A2.061',
              label: 'Land Surface Temperature/3-Band Emissivity 8-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD15A2H.061',
              name: 'MOD15A2H.061',
              label: 'Leaf Area Index/FPAR 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD16A2GF.061',
              name: 'MOD16A2GF.061',
              label: 'Net Evapotranspiration Gap-Filled 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD16A3GF.061',
              name: 'MOD16A3GF.061',
              label: 'Net Evapotranspiration Gap-Filled Yearly Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD17A3HGF.061',
              name: 'MOD17A3HGF.061',
              label: 'Net Primary Production Gap-Filled Yearly Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD10A1.061',
              name: 'MOD10A1.061',
              label: 'Snow Cover Daily Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD10A2.061',
              name: 'MOD10A2.061',
              label: 'Snow Cover 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD09Q1.061',
              name: 'MOD09Q1.061',
              label: 'Surface Reflectance 8-Day Global 250m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD09A1.061',
              name: 'MOD09A1.061',
              label: 'Surface Reflectance 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD14A1.061',
              name: 'MOD14A1.061',
              label: 'Thermal Anomalies/Fire Daily Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD14A2.061',
              name: 'MOD14A2.061',
              label: 'Thermal Anomalies/Fire 8-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD13Q1.061',
              name: 'MOD13Q1.061',
              label: 'Vegetation Indices 16-Day Global 250m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD13A1.061',
              name: 'MOD13A1.061',
              label: 'Vegetation Indices 16-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MOD13A2.061',
              name: 'MOD13A2.061',
              label: 'Vegetation Indices 16-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
      ],
    },
    {
      id: ODataCollections.MODIS_AQUA.id,
      label: ODataCollections.MODIS_AQUA.label,
      collectionName: ODataCollections.MODIS_AQUA.collection,
      type: 'collection',
      supportsCloudCover: false,
      items: [
        {
          id: 'MODIS',
          label: 'MODIS',
          type: 'instrument',
          items: [
            {
              id: 'MYD17A2H.061',
              name: 'MYD17A2H.061',
              label: 'Gross Primary Productivity 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD17A2HGF.061',
              name: 'MYD17A2HGF.061',
              label: 'Gross Primary Productivity Gap-Filled 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD11A1.061',
              name: 'MYD11A1.061',
              label: 'Land Surface Temperature/Emissivity Daily Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD11A2.061',
              name: 'MYD11A2.061',
              label: 'Land Surface Temperature/Emissivity 8-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD21A2.061',
              name: 'MYD21A2.061',
              label: 'Land Surface Temperature/3-Band Emissivity 8-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD15A2H.061',
              name: 'MYD15A2H.061',
              label: 'Leaf Area Index/FPAR 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD16A3GF.061',
              name: 'MYD16A3GF.061',
              label: 'Net Evapotranspiration Gap-Filled Yearly Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD17A3HGF.061',
              name: 'MYD17A3HGF.061',
              label: 'Net Primary Production Gap-Filled Yearly Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD10A1.061',
              name: 'MYD10A1.061',
              label: 'Snow Cover Daily Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD10A2.061',
              name: 'MYD10A2.061',
              label: 'Snow Cover 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD09Q1.061',
              name: 'MYD09Q1.061',
              label: 'Surface Reflectance 8-Day Global 250m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD09A1.061',
              name: 'MYD09A1.061',
              label: 'Surface Reflectance 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD14A1.061',
              name: 'MYD14A1.061',
              label: 'Thermal Anomalies/Fire Daily Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD14A2.061',
              name: 'MYD14A2.061',
              label: 'Thermal Anomalies/Fire 8-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD13Q1.061',
              name: 'MYD13Q1.061',
              label: 'Vegetation Indices 16-Day Global 250m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD13A1.061',
              name: 'MYD13A1.061',
              label: 'Vegetation Indices 16-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MYD13A2.061',
              name: 'MYD13A2.061',
              label: 'Vegetation Indices 16-Day Global 1km',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
      ],
    },
    {
      id: ODataCollections.MODIS_TERRAAQUA.id,
      label: ODataCollections.MODIS_TERRAAQUA.label,
      collectionName: ODataCollections.MODIS_TERRAAQUA.collection,
      type: 'collection',
      supportsCloudCover: false,
      items: [
        {
          id: 'MODIS',
          label: 'MODIS',
          type: 'instrument',
          items: [
            {
              id: 'MCD43A4.061',
              name: 'MCD43A4.061',
              label: 'BRDF/Albedo Nadir BRDF-Adjusted Daily Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MCD64A1.061',
              name: 'MCD64A1.061',
              label: 'Direct Broadcast Burned Area Monthly Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MCD12Q1.061',
              name: 'MCD12Q1.061',
              label: 'Land Cover Type Yearly Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MCD15A3H.061',
              name: 'MCD15A3H.061',
              label: 'Leaf Area Index/FPAR 4-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
            {
              id: 'MCD15A2H.061',
              name: 'MCD15A2H.061',
              label: 'Leaf Area Index/FPAR 8-Day Global 500m',
              customFilterQueryByProductType: true,
              type: 'productType',
            },
          ],
        },
      ],
    },
  ],
};

export const recursiveCollectionCLMS = [
  {
    id: ODataCollections.CLMS_BIOGEOPHYSICAL_PARAMETERS.id,
    label: ODataCollections.CLMS_BIOGEOPHYSICAL_PARAMETERS.label,
    type: 'collection',
    collectionName: ODataCollections.CLMS_BIOGEOPHYSICAL_PARAMETERS.collection,
    supportsGeometry: false,
    supportsCloudCover: false,
    items: [
      {
        id: 'AUXILIARY_DATA',
        label: 'Auxiliary Data',
        type: 'instrument',
        supportsCloudCover: false,
        customFilterExpression: `(${FilterElement.Attribute(
          ODataAttributes.productType,
          ODataFilterOperator.eq,
          'auxiliary_data',
        )})`,
        items: [
          {
            id: 'CLOUD_MASK',
            label: 'Cloud Mask',
            type: 'group',
            items: [
              {
                id: 'clms_wsi_cloud-classification_europe_utm_20m_daily_v1',
                label: 'Cloud Classification, Sentinel-2, Europe, Daily, 20m, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_cloud-classification_europe_utm_20m_daily_v1',
                )})`,
              },
            ],
          },
        ],
      },
      {
        id: 'EVAPOTRANSPIRATION',
        label: 'Evapotranspiration',
        type: 'instrument',
        selected: false,
        supportsInstrumentName: false,
        supportsCloudCover: false,
        items: [
          {
            id: 'eta_global_300m_10daily_v1',
            label: 'ETA, Global, 10-daily, 300m, (2025–present), V1',
            type: 'productType',
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.datasetIdentifier,
              ODataFilterOperator.eq,
              'eta_global_300m_10daily_v1',
            )})`,
          },
          {
            id: 'hf_global_300m_daily_v1',
            label: 'HF, Global, Daily, 300m, (2025–present), V1',
            type: 'productType',
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.datasetIdentifier,
              ODataFilterOperator.eq,
              'hf_global_300m_daily_v1',
            )})`,
          },
        ],
      },
      {
        id: 'SNOW',
        label: 'Snow',
        type: 'group',
        items: [
          {
            id: 'SNOW_COVER_EXTENT',
            label: 'Snow Cover Extent',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'snow_cover_extent',
            )})`,
            items: [
              {
                id: 'clms_wsi_fractional-snow-cover_europe_utm_20m_daily_v2',
                label: 'Fractional Snow Cover, Europe, Daily, 20m, (2016–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_fractional-snow-cover_europe_utm_20m_daily_v2',
                )})`,
              },
              {
                id: 'clms_wsi_gap-filled-fractional-snow-cover_europe_utm_60m_daily_v1',
                label: 'Gap-filled Fractional Snow Cover, Europe, Daily, 60m, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_gap-filled-fractional-snow-cover_europe_utm_60m_daily_v1',
                )})`,
              },
              {
                id: 'sce_europe_500m_daily_v1',
                label: 'Europe, Daily, 500m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'sce_europe_500m_daily_v1',
                )})`,
              },
              {
                id: 'sce_northernhemisphere_1km_daily_v1',
                label: 'Northern Hemisphere, Daily, 1km, (2018–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'sce_northernhemisphere_1km_daily_v1',
                )})`,
              },
              {
                id: 'sce_global_1km_daily_v1',
                label: 'Global, Daily, 1km, (2025–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'sce_global_1km_daily_v1',
                )})`,
              },
              {
                id: 'clms_wsi_snow-phenology-s1-s2_europe_utm_60m_yearly_v1',
                label: 'Snow Phenology S1+S2, Europe (high mountains), Yearly, 60m/100m, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_snow-phenology-s1-s2_europe_utm_60m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_wsi_snow-phenology-s2_europe_utm_20m_yearly_v1',
                label: 'Snow Phenology S2, Europe, Yearly, 20m/100m, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_snow-phenology-s2_europe_utm_20m_yearly_v1',
                )})`,
              },
            ],
          },
          {
            id: 'SNOW_STATE',
            label: 'Snow State',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'snow_state',
            )})`,
            items: [
              {
                id: 'clms_wsi_sar-wet-snow_europe_utm_60m_daily_v2',
                label: 'SAR Wet Snow, Europe (high mountains), Daily, 60m, (2016–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_sar-wet-snow_europe_utm_60m_daily_v2',
                )})`,
              },
              {
                id: 'clms_wsi_wet-dry-snow_europe_utm_60m_daily_v2',
                label: 'Wet/Dry Snow, Europe, Daily, 60m, (2016–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_wet-dry-snow_europe_utm_60m_daily_v2',
                )})`,
              },
            ],
          },
          {
            id: 'SNOW_WATER_EQUIVALENT',
            label: 'Snow Water Equivalent',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'snow_water_equivalent',
            )})`,
            items: [
              {
                id: 'swe_northernhemisphere_5km_daily_v1',
                label: 'Northern Hemisphere, Daily, 5km, (2006–2024), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swe_northernhemisphere_5km_daily_v1',
                )})`,
              },
              {
                id: 'swe_northernhemisphere_5km_daily_v2',
                label: 'Northern Hemisphere, Daily, 5km, (2024–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swe_northernhemisphere_5km_daily_v2',
                )})`,
              },
            ],
          },
        ],
      },
      {
        id: 'SOIL_MOISTURE',
        label: 'Soil Moisture',
        type: 'group',
        items: [
          {
            id: 'SOIL_WATER_INDEX',
            label: 'Soil Water Index',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'soil_water_index',
            )})`,
            items: [
              {
                id: 'swi_europe_1km_daily_v1',
                label: 'Europe, Daily, 1km, (2015–2025), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi_europe_1km_daily_v1',
                )})`,
              },
              {
                id: 'swi_europe_1km_daily_v2',
                label: 'Europe, Daily, 1km, (2025–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi_europe_1km_daily_v2',
                )})`,
              },
              {
                id: 'swi_global_1km_daily_v3',
                label: 'Global, Daily, 1km, (2015–present), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi_global_1km_daily_v3',
                )})`,
              },
              {
                id: 'swi_global_12.5km_daily_v3',
                label: 'Global, Daily, 12.5km, (2007–2025), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi_global_12.5km_daily_v3',
                )})`,
              },
              {
                id: 'swi_global_12.5km_daily_v4',
                label: 'Global, Daily, 12.5km, (2007–present), V4',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi_global_12.5km_daily_v4',
                )})`,
              },
              {
                id: 'swi_global_12.5km_10daily_v3',
                label: 'Global, 10-daily, 12.5km, (2007–2025), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi_global_12.5km_10daily_v3',
                )})`,
              },
              {
                id: 'swi_global_12.5km_10daily_v4',
                label: 'Global, 10-daily, 12.5km, (2007–present), V4',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi_global_12.5km_10daily_v4',
                )})`,
              },
              {
                id: 'swi-static_global_12.5km_daily_v3',
                label: 'Static Layers, Global, Daily, 12.5km, V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi-static_global_12.5km_daily_v3',
                )})`,
              },

              {
                id: 'swi-timeseries_global_12.5km_daily_v3',
                label: 'Time Series, Global, Daily, 12.5km, (2007–2024), V3',
                type: 'productType',
                // Searched through STAC when ticked on its own (see splitSelection in
                // collectionConfigTree.ts); ticking the instrument or a parent keeps it on OData.
                supportsStacSearch: true,
                collectionName: STAC_COLLECTIONS.CLMS_SWI_TIMESERIES_GLOBAL_12_5KM_DAILY_V3,
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi-timeseries_global_12.5km_daily_v3',
                )})`,
              },
              {
                id: 'swi-timeseries_global_12.5km_daily_v4',
                label: 'Time Series, Global, Daily, 12.5km, (2007–present), V4',
                type: 'productType',
                supportsStacSearch: true,
                collectionName: STAC_COLLECTIONS.CLMS_SWI_TIMESERIES_GLOBAL_12_5KM_DAILY_V4,
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'swi-timeseries_global_12.5km_daily_v4',
                )})`,
              },
            ],
          },
          {
            id: 'SURFACE_SOIL_MOISTURE',
            label: 'Surface Soil Moisture',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'surface_soil_moisture',
            )})`,
            items: [
              {
                id: 'ssm_europe_1km_daily_v1',
                label: 'Europe, Daily, 1km, (2014–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ssm_europe_1km_daily_v1',
                )})`,
              },
              {
                id: 'ssm_global_1km_daily_v2',
                label: 'Global, Daily, 1km, (2015–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ssm_global_1km_daily_v2',
                )})`,
              },
            ],
          },
        ],
      },
      {
        id: 'TEMPERATURE_AND_REFLECTANCE',
        label: 'Temperature and Reflectance',
        type: 'group',
        items: [
          {
            id: 'LAND_SURFACE_TEMPERATURE',
            label: 'Land Surface Temperature',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'land_surface_temperature',
            )})`,
            items: [
              {
                id: 'lst_global_3km_hourly_v3',
                label: 'Global, Hourly, 3km, (2018–present), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst_global_3km_hourly_v3',
                )})`,
              },
              {
                id: 'lst_global_5km_hourly_v1',
                label: 'Global, Hourly, 5km, (2010–2021), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst_global_5km_hourly_v1',
                )})`,
              },
              {
                id: 'lst_global_5km_hourly_v2',
                label: 'Global, Hourly, 5km, (2021–2026), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst_global_5km_hourly_v2',
                )})`,
              },
              {
                id: 'lst-tci_global_3km_10daily_v3',
                label: 'Synthesis and Thermal Condition Index, Global, 3km, 10-daily, (2018–present), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst-tci_global_3km_10daily_v3',
                )})`,
              },
              {
                id: 'lst-tci_global_5km_10daily_v1',
                label: 'Synthesis and Thermal Condition Index, Global, 5km, 10-daily, (2017–2021), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst-tci_global_5km_10daily_v1',
                )})`,
              },
              {
                id: 'lst-tci_global_5km_10daily_v2',
                label: 'Synthesis and Thermal Condition Index, Global, 5km, 10-daily, (2021–2026), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst-tci_global_5km_10daily_v2',
                )})`,
              },
              {
                id: 'lst-daily-cycle_global_3km_10daily_v3',
                label: 'Daily Cycle, Global, 10-daily, 3km, (2018–present), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst-daily-cycle_global_3km_10daily_v3',
                )})`,
              },
              {
                id: 'lst-daily-cycle_global_5km_10daily_v1',
                label: 'Daily Cycle, Global, 10-daily, 5km, (2017–2021), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst-daily-cycle_global_5km_10daily_v1',
                )})`,
              },
              {
                id: 'lst-daily-cycle_global_5km_10daily_v2',
                label: 'Daily Cycle, Global, 10-daily, 5km, (2021–2026), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lst-daily-cycle_global_5km_10daily_v2',
                )})`,
              },
            ],
          },
          {
            id: 'LAKE_SURFACE_WATER_TEMPERATURE',
            label: 'Lake Surface Water Temperature',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'lake_surface_water_temperature',
            )})`,
            items: [
              {
                id: 'lswt-offline_global_1km_10daily_v1',
                label: 'Offline, Global, 10-daily, 1km, (2002–2012), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lswt-offline_global_1km_10daily_v1',
                )})`,
              },
              {
                id: 'lswt-nrt_global_1km_10daily_v1',
                label: 'NRT, Global, 10-daily, 1km, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lswt-nrt_global_1km_10daily_v1',
                )})`,
              },
            ],
          },
          {
            id: 'TOP_OF_CANOPY_REFLECTANCES',
            label: 'Top of Canopy Reflectances',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'top-of-canopy_reflectances',
            )})`,
            items: [
              {
                id: 'toc_global_300m_daily_v2',
                label: 'TOC, Global, Daily, 300m, (2018–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'toc_global_300m_daily_v2',
                )})`,
              },
            ],
          },
        ],
      },
      {
        id: 'VEGETATION',
        label: 'Vegetation',
        type: 'group',
        items: [
          {
            id: 'BURNT_AREA',
            label: 'Burnt Area',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'burnt_area',
            )})`,
            items: [
              {
                id: 'ba_global_300m_daily_v3',
                label: 'Global, Daily, 300m, (2023–2025), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ba_global_300m_daily_v3',
                )})`,
              },
              {
                id: 'ba_global_300m_monthly_v3',
                label: 'Global, Monthly, 300m, (2019–2025), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ba_global_300m_monthly_v3',
                )})`,
              },
              {
                id: 'ba_global_300m_daily_v4',
                label: 'Global, Daily, 300m, (2024–present), V4',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ba_global_300m_daily_v4',
                )})`,
              },
              {
                id: 'ba_global_300m_monthly_v4',
                label: 'Global, Monthly, 300m, (2018–present), V4',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ba_global_300m_monthly_v4',
                )})`,
              },
            ],
          },
          {
            id: 'DRY_GROSS_DRY_MATTER_PRODUCTIVITY',
            label: 'Dry/Gross Dry Matter Productivity',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'dry-gross_dry_matter_productivity',
            )})`,
            items: [
              {
                id: 'dmp_global_300m_10daily_v1',
                label: 'Dry Matter Productivity, Global, 10-daily, 300m, (2014–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'dmp_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'dmp_global_300m_10daily_v2',
                label: 'Dry Matter Productivity, Global, 10-daily, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'dmp_global_300m_10daily_v2',
                )})`,
              },
              {
                id: 'dmp_global_1km_10daily_v2',
                label: 'Dry Matter Productivity, Global, 10-daily, 1km, (1999–2020), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'dmp_global_1km_10daily_v2',
                )})`,
              },
              {
                id: 'gdmp_global_300m_10daily_v1',
                label: 'Gross Dry Matter Productivity, Global, 10-daily, 300m, (2014–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'gdmp_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'gdmp_global_300m_10daily_v2',
                label: 'Gross Dry Matter Productivity, Global, 10-daily, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'gdmp_global_300m_10daily_v2',
                )})`,
              },
              {
                id: 'gdmp_global_1km_10daily_v2',
                label: 'Gross Dry Matter Productivity, Global, 10-daily, 1km, (1999–2020), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'gdmp_global_1km_10daily_v2',
                )})`,
              },
            ],
          },
          {
            id: 'NET_GROSS_PRIMARY_PRODUCTION',
            label: 'Net/Gross Primary Production',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'net-gross_primary_production',
            )})`,
            items: [
              {
                id: 'npp_global_300m_10daily_v1',
                label: 'Net Primary Production, Global, 10-daily, 300m, (2023–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'npp_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'npp_global_300m_10daily_v2',
                label: 'Net Primary Production, Global, 10-daily, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'npp_global_300m_10daily_v2',
                )})`,
              },
              {
                id: 'gpp_global_300m_10daily_v1',
                label: 'Gross Primary Production, Global, 10-daily, 300m, (2023–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'gpp_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'gpp_global_300m_10daily_v2',
                label: 'Gross Primary Production, Global, 10-daily, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'gpp_global_300m_10daily_v2',
                )})`,
              },
            ],
          },
          {
            id: 'VEGETATION_INDICES',
            label: 'Vegetation Indices',
            type: 'instrument',
            selected: true,
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'vegetation_indices',
            )})`,
            items: [
              {
                id: 'ndvi_global_1km_10daily_v3',
                label: 'NDVI, Global, 10-daily, 1km, (1999–2020), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ndvi_global_1km_10daily_v3',
                )})`,
              },
              {
                id: 'ndvi_global_300m_10daily_v3',
                label: 'NDVI, Global, 10-daily, 300m, (2014–present), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ndvi_global_300m_10daily_v3',
                )})`,
              },
              {
                id: 'ndvi_global_300m_10daily_v2',
                label: 'NDVI, Global, 10-daily, 300m, (2020–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ndvi_global_300m_10daily_v2',
                )})`,
              },
              {
                id: 'ndvi_global_300m_10daily_v1',
                label: 'NDVI, Global, 10-daily, 300m, (2014–2020), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ndvi_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'ndvi-lts_global_1km_10daily_v3',
                label: 'NDVI Long Term Statistics, Global, 10-daily, 1km, (1999–2019), V3',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'ndvi-lts_global_1km_10daily_v3',
                )})`,
              },
            ],
          },
          {
            id: 'VEGETATION_SEASONAL_TRAJECTORIES',
            label: 'Vegetation Seasonal Trajectories',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'vegetation_seasonal_trajectories',
            )})`,
            items: [
              {
                id: 'clms_vpp_st-ppi_europe_utm_10m_10daily_v1',
                label: 'VPP ST-PPI, Europe, 10-daily, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_st-ppi_europe_utm_10m_10daily_v1',
                )})`,
              },
            ],
          },
          {
            id: 'VEGETATION_PHENOLOGY_AND_PRODUCTIVITY_PARAMETERS',
            label: 'Vegetation Phenology and Productivity Parameters',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'vegetation_phenology_and_productivity_parameters',
            )})`,
            items: [
              {
                id: 'lsp_global_300m_yearly_v1',
                label: 'LSP, Global, Yearly, 300m, (2023–2024), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lsp_global_300m_yearly_v1',
                )})`,
              },
              {
                id: 'lsp_global_300m_yearly_v2',
                label: 'LSP, Global, Yearly, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lsp_global_300m_yearly_v2',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-ampl_europe_utm_10m_yearly_v1',
                label: 'VPP AMPL, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-ampl_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-eosd_europe_utm_10m_yearly_v1',
                label: 'VPP EOSD, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-eosd_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-eosv_europe_utm_10m_yearly_v1',
                label: 'VPP EOSV, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-eosv_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-length_europe_utm_10m_yearly_v1',
                label: 'VPP LENGTH, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-length_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-lslope_europe_utm_10m_yearly_v1',
                label: 'VPP LSLOPE, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-lslope_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-maxd_europe_utm_10m_yearly_v1',
                label: 'VPP MAXD, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-maxd_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-maxv_europe_utm_10m_yearly_v1',
                label: 'VPP MAXV, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-maxv_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-minv_europe_utm_10m_yearly_v1',
                label: 'VPP MINV, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-minv_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-qflag_europe_utm_10m_yearly_v1',
                label: 'VPP QFLAG, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-qflag_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-rslope_europe_utm_10m_yearly_v1',
                label: 'VPP RSLOPE, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-rslope_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-sosd_europe_utm_10m_yearly_v1',
                label: 'VPP SOSD, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-sosd_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-sosv_europe_utm_10m_yearly_v1',
                label: 'VPP SOSV, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-sosv_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-sprod_europe_utm_10m_yearly_v1',
                label: 'VPP SPROD, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-sprod_europe_utm_10m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_vpp_vpp-tprod_europe_utm_10m_yearly_v1',
                label: 'VPP TPROD, Europe, Yearly, 10m, (2017–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_vpp_vpp-tprod_europe_utm_10m_yearly_v1',
                )})`,
              },
            ],
          },
          {
            id: 'VEGETATION_PROPERTIES',
            label: 'Vegetation Properties',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'vegetation_properties',
            )})`,
            items: [
              {
                id: 'fapar_global_300m_10daily_v1',
                label:
                  'Fraction of Absorbed Photosynthetically Active Radiation, Global, 10-daily, 300m, (2014–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'fapar_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'fapar_global_300m_10daily_v2',
                label:
                  'Fraction of Absorbed Photosynthetically Active Radiation, Global, 10-daily, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'fapar_global_300m_10daily_v2',
                )})`,
              },
              {
                id: 'fapar_global_1km_10daily_v2',
                label:
                  'Fraction of Absorbed Photosynthetically Active Radiation, Global, 10-daily, 1km, (1999–2020), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'fapar_global_1km_10daily_v2',
                )})`,
              },
              {
                id: 'fcover_global_1km_10daily_v2',
                label: 'Fraction of Green Vegetation Cover, Global, 10-daily, 1km, (1999–2020), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'fcover_global_1km_10daily_v2',
                )})`,
              },
              {
                id: 'fcover_global_300m_10daily_v1',
                label: 'Fraction of Green Vegetation Cover, Global, 10-daily, 300m, (2014–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'fcover_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'fcover_global_300m_10daily_v2',
                label: 'Fraction of Green Vegetation Cover, Global, 10-daily, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'fcover_global_300m_10daily_v2',
                )})`,
              },
              {
                id: 'lai_global_1km_10daily_v2',
                label: 'Leaf Area Index, Global, 10-daily, 1km, (1999–2020), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lai_global_1km_10daily_v2',
                )})`,
              },
              {
                id: 'lai_global_300m_10daily_v1',
                label: 'Leaf Area Index, Global, 10-daily, 300m, (2014–2026), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lai_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'lai_global_300m_10daily_v2',
                label: 'Leaf Area Index, Global, 10-daily, 300m, (2014–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lai_global_300m_10daily_v2',
                )})`,
              },
            ],
          },
        ],
      },
      {
        id: 'WATER_BODIES',
        label: 'Water Bodies',
        type: 'group',
        items: [
          {
            id: 'LAKE_WATER_QUALITY',
            label: 'Lake Water Quality',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'lake_water_quality',
            )})`,
            items: [
              {
                id: 'lwq-nrt_global_100m_10daily_v1',
                label: 'Global NRT, 10-daily, 100m, (2019–2024), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lwq-nrt_global_100m_10daily_v1',
                )})`,
              },
              {
                id: 'lwq-nrt_global_100m_10daily_v2',
                label: 'Global NRT, 10-daily, 100m, (2024–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lwq-nrt_global_100m_10daily_v2',
                )})`,
              },
              {
                id: 'lwq-nrt_global_300m_10daily_v1',
                label: 'Global NRT, 10-daily, 300m, (2002–2012), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lwq-nrt_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'lwq-nrt_global_300m_10daily_v2',
                label: 'Global NRT, 10-daily, 300m, (2024–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lwq-nrt_global_300m_10daily_v2',
                )})`,
              },
              {
                id: 'lwq-reproc_global_300m_10daily_v1',
                label: 'Global Reproc, 10-daily, 300m, (2002–2012), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lwq-reproc_global_300m_10daily_v1',
                )})`,
              },
            ],
          },
          {
            id: 'RIVER_AND_LAKE_ICE_EXTENT',
            label: 'River and Lake Ice Extent',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'river_and_lake_ice_extent',
            )})`,
            items: [
              {
                id: 'lie_baltic_250m_daily_v1',
                label: 'Baltic, Daily, 250m, (2017–2024), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lie_baltic_250m_daily_v1',
                )})`,
              },
              {
                id: 'lie_northernhemisphere_500m_daily_v1',
                label: 'Northern Hemisphere, Daily, 500m, (2021–2025), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lie_northernhemisphere_500m_daily_v1',
                )})`,
              },
              {
                id: 'lie_europe_250m_daily_v2',
                label: 'Europe, Daily, 250m, (2024–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lie_europe_250m_daily_v2',
                )})`,
              },
              {
                id: 'lie_global_500m_daily_v2',
                label: 'Global, Daily, 500m, (2025–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'lie_global_500m_daily_v2',
                )})`,
              },
            ],
          },
          {
            id: 'RIVER_AND_LAKE_WATER_LEVEL',
            label: 'River and Lake Water Level',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'river_and_lake_water_level',
            )})`,
            items: [
              {
                id: 'wl-lakes_global_vector_daily_v2',
                label: 'Lake Water Level NRT (vector), Daily, (1992–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'wl-lakes_global_vector_daily_v2',
                )})`,
              },
              {
                id: 'wl-rivers_global_vector_daily_v2',
                label: 'River Water Level NRT (vector), Daily, (2002–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'wl-rivers_global_vector_daily_v2',
                )})`,
              },
            ],
          },
          {
            id: 'WATER_AND_ICE_COVER',
            label: 'Water and Ice Cover',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'river_and_lake_ice_extent',
            )})`,
            items: [
              {
                id: 'clms_wsi_ice-cover-duration_europe_utm_20m_yearly_v1',
                label: 'Ice Cover Duration, Europe, Yearly, 20m/100m, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_ice-cover-duration_europe_utm_20m_yearly_v1',
                )})`,
              },
              {
                id: 'clms_wsi_water-ice-cover-search_group',
                label: 'Water Ice Cover, Europe, Daily, 20m/60m, (2016-present), V1',
                type: 'productType',
                // Intentionally matches all three WSI Water and Ice Cover datasets (S1, S2, S1+S2) as one search item.
                // S1 and S2 are matched by datasetAlias; S1+S2 has no alias, so it's matched by datasetIdentifier instead.
                customFilterExpression: `((${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_water-ice-cover-s1_europe_utm_60m_daily_v1',
                )}) or (${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_water-ice-cover-s2_europe_utm_20m_daily_v1',
                )}) or (${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_wsi_water-ice-cover-s1-s2_europe_utm_20m_daily_v1',
                )}))`,
              },
            ],
          },
          {
            id: 'WATER_BODIES_1',
            label: 'Water Bodies',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'water_bodies',
            )})`,
            items: [
              {
                id: 'wb_global_100m_monthly_v1',
                label: 'Global, Monthly, 100m, (2020–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'wb_global_100m_monthly_v1',
                )})`,
              },
              {
                id: 'wb_global_300m_monthly_v2',
                label: 'Global, Monthly, 300m, (2020–present), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'wb_global_300m_monthly_v2',
                )})`,
              },
              {
                id: 'wb_global_300m_10daily_v1',
                label: 'Global, 10-daily, 300m, (2014–2020), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'wb_global_300m_10daily_v1',
                )})`,
              },
              {
                id: 'wb_global_1km_10daily_v2',
                label: 'Global, 10-daily, 1km, (1998–2018), V2',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'wb_global_1km_10daily_v2',
                )})`,
              },
            ],
          },
          {
            id: 'WATER_EXTENT',
            label: 'Water Extent',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'water_extent',
            )})`,
            items: [
              {
                id: 'clms_wsi_high-resolution-water-layer_europe_laea_10m_3yearly_v1',
                label: 'High Resolution Water Layer, Europe, 3-yearly, 10m/100m, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetAlias,
                  ODataFilterOperator.eq,
                  'clms_wsi_high-resolution-water-layer',
                )})`,
              },
              {
                id: 'clms_wsi_water-cover-duration_europe_utm_10m_yearly_v1',
                label: 'Water Cover Duration, Europe, Yearly, 10m/100m, (2016–present), V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetAlias,
                  ODataFilterOperator.eq,
                  'clms_wsi_water-cover-duration',
                )})`,
              },
            ],
          },
        ],
      },
    ],
    additionalFilters: [
      {
        id: AttributeNames.fileFormat,
        render: MultiSelectInput,
        getOptions: () => [
          { value: 'nc', label: 'NetCDF' },
          { value: 'cog', label: 'Cloud Optimized GeoTIFF' },
        ],
      },
      {
        id: AttributeNames.consolidationPeriod,
        title: FormatedAttributeNames.consolidationPeriod(),
        render: MultiSelectInput,
        getOptions: () => [
          AttributeConsolidationPeriodValues.RT0,
          AttributeConsolidationPeriodValues.RT1,
          AttributeConsolidationPeriodValues.RT2,
          AttributeConsolidationPeriodValues.RT5,
          AttributeConsolidationPeriodValues.RT6,
        ],
      },
      {
        id: AttributeNames.datasetIdentifier,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.datasetIdentifier(),
      },
      {
        id: AttributeNames.productType,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.productType(),
      },
      {
        id: AttributeNames.cloudCover,
        render: NumericInput,
        type: 'integer',
        min: 0,
        max: 100,
        placeholder: '0-100',
        filterElement: FilterElement.CustomFilter,
        customFilter: createBiogeophysicalCloudCoverFilter,
      },
      {
        id: 'Projection & Resolution',
        render: MultiSelectInput,
        getOptions: () => [
          { value: 'utm|10m', label: 'UTM 10 m' },
          { value: 'utm|20m', label: 'UTM 20 m' },
          { value: 'utm|60m', label: 'UTM 60 m' },
          { value: 'laea|10m', label: 'LAEA 10 m' },
          { value: 'laea|20m', label: 'LAEA 20 m' },
          { value: 'laea|60m', label: 'LAEA 60 m' },
          { value: 'laea|100m', label: 'LAEA 100 m' },
        ],
        filterElement: FilterElement.CustomFilter,
        customFilter: createBiogeophysicalProjectionGridFilter,
      },
      {
        id: AttributeNames.missionShortName,
        render: MultiSelectInput,
        getOptions: () => [
          { value: 'SENTINEL1', label: 'S1' },
          { value: 'SENTINEL2', label: 'S2' },
          { value: 'SENTINEL3', label: 'S3' },
          { value: 'COMBINED', label: 'S1 + S2' },
        ],
      },
    ],
  },
  {
    id: ODataCollections.CLMS_LAND_COVER_AND_LAND_USE_IN_PRIORITY_AREAS.id,
    label: ODataCollections.CLMS_LAND_COVER_AND_LAND_USE_IN_PRIORITY_AREAS.label,
    type: 'collection',
    collectionName: ODataCollections.CLMS_LAND_COVER_AND_LAND_USE_IN_PRIORITY_AREAS.collection,
    supportsGeometry: false,
    supportsCloudCover: false,
    items: [
      {
        id: 'PROTECTED_AREAS',
        label: 'Protected Areas',
        type: 'instrument',
        supportsCloudCover: false,
        customFilterExpression: `(${FilterElement.Attribute(
          ODataAttributes.productType,
          ODataFilterOperator.eq,
          'protected_areas',
        )})`,
        items: [
          {
            id: 'LAND_COVER_LAND_USE',
            label: 'Land Cover and Land Use',
            type: 'group',
            items: [
              {
                id: 'clms_pa_land-cover-land-use_europe_V05ha_3yearly_v1',
                label: 'Land Cover and Land Use, 3-yearly, 2021',
                type: 'productType',
                multiCustomFilterExpression: [
                  `(${FilterElement.Attribute(
                    ODataAttributes.datasetIdentifier,
                    ODataFilterOperator.eq,
                    'clms_pa_land-cover-land-use_europe_V05ha_3yearly_v1',
                  )})`,
                  `(${FilterElement.Attribute(
                    ODataAttributes.nominalDate,
                    ODataFilterOperator.eq,
                    '2021-01-01T00:00:00.000000Z',
                  )})`,
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'URBAN_ATLAS',
        label: 'Urban Atlas',
        type: 'instrument',
        supportsCloudCover: false,
        customFilterExpression: `(${FilterElement.Attribute(
          ODataAttributes.productType,
          ODataFilterOperator.eq,
          'urban_atlas',
        )})`,
        items: [
          {
            id: 'BUILDING_HEIGHT',
            label: 'Building Height',
            type: 'group',
            items: [
              {
                id: 'clms_ua_building-height_europe_10m_3yearly_v1',
                label: 'Building Height, Europe, 10m, 3-yearly, 2021, V1',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_ua_building-height_europe_10m_3yearly_v1',
                )})`,
              },
            ],
          },
          {
            id: 'LAND_COVER_LAND_USE',
            label: 'Land Cover and Land Use',
            type: 'group',
            items: [
              {
                id: 'clms_ua_land-cover-land-use_europe_V025ha_3yearly_v1_2018',
                label: 'Land Cover and Land Use, 3-yearly, 2018',
                type: 'productType',
                multiCustomFilterExpression: [
                  `(${FilterElement.Attribute(
                    ODataAttributes.datasetIdentifier,
                    ODataFilterOperator.eq,
                    'clms_ua_land-cover-land-use_europe_V025ha_3yearly_v1',
                  )})`,
                  `(${FilterElement.Attribute(
                    ODataAttributes.nominalDate,
                    ODataFilterOperator.eq,
                    '2018-01-01T00:00:00.000000Z',
                  )})`,
                ],
              },
              {
                id: 'clms_ua_land-cover-land-use_europe_V025ha_3yearly_v1_2021',
                label: 'Land Cover and Land Use, 3-yearly, 2021',
                type: 'productType',
                multiCustomFilterExpression: [
                  `(${FilterElement.Attribute(
                    ODataAttributes.datasetIdentifier,
                    ODataFilterOperator.eq,
                    'clms_ua_land-cover-land-use_europe_V025ha_3yearly_v1',
                  )})`,
                  `(${FilterElement.Attribute(
                    ODataAttributes.nominalDate,
                    ODataFilterOperator.eq,
                    '2021-01-01T00:00:00.000000Z',
                  )})`,
                ],
              },
            ],
          },
          {
            id: 'LAND_COVER_LAND_USE_CHANGE',
            label: 'Land Cover and Land Use Change',
            type: 'group',
            items: [
              {
                id: 'clms_ua_land-cover-land-use-change_europe_V010ha_3yearly_v1',
                label: 'Land Cover and Land Use Change, 3-yearly, 2018-2021',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_ua_land-cover-land-use-change_europe_V010ha_3yearly_v1',
                )})`,
              },
            ],
          },
          {
            id: 'STREET_TREE_LAYER',
            label: 'Street Tree Layer',
            type: 'group',
            items: [
              {
                id: 'clms_ua_street-tree-layer_europe_V005ha_3yearly_v1',
                label: 'Street Tree Layer, 3-yearly, 2021',
                type: 'productType',
                customFilterExpression: `(${FilterElement.Attribute(
                  ODataAttributes.datasetIdentifier,
                  ODataFilterOperator.eq,
                  'clms_ua_street-tree-layer_europe_V005ha_3yearly_v1',
                )})`,
              },
            ],
          },
        ],
      },
    ],
    additionalFilters: [
      {
        id: AttributeNames.countryCode,
        render: SearchableMultiSelectInput,
        getOptions: () => Object.values(AttributeCountryCodeValues),
      },
      {
        id: AttributeNames.duId,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.duId(),
      },
    ],
  },
  {
    id: ODataCollections.CLMS_LAND_COVER_AND_LAND_USE_MAPPING.id,
    label: ODataCollections.CLMS_LAND_COVER_AND_LAND_USE_MAPPING.label,
    type: 'collection',
    collectionName: ODataCollections.CLMS_LAND_COVER_AND_LAND_USE_MAPPING.collection,
    supportsGeometry: false,
    supportsCloudCover: false,
    items: [
      {
        id: 'CLCPLUS_LULUCF_INSTANCE',
        label: 'CLCplus LULUCF Instance',
        type: 'instrument',
        supportsCloudCover: false,
        customFilterExpression: `(${FilterElement.Attribute(
          ODataAttributes.productType,
          ODataFilterOperator.eq,
          'clcplus_instance',
        )})`,
        items: [
          {
            id: 'clms_clcplus_lulucf-instance_europe_100m_yearly_v1',
            label:
              'CLCplus Land Use, Land-Use Change and Forestry Instance, Europe, Yearly, 100m, (2018-present), V1',
            type: 'productType',
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.datasetIdentifier,
              ODataFilterOperator.eq,
              'clms_clcplus_lulucf-instance_europe_100m_yearly_v1',
            )})`,
          },
        ],
      },
      {
        id: 'CROPLANDS',
        label: 'Croplands',
        type: 'group',
        items: [
          {
            id: 'CROPPING_PATTERNS',
            label: 'Cropping Patterns',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'cropping_patterns',
            )})`,
            items: [
              {
                id: 'BARE_SOIL_AFTER',
                label: 'Bare Soil After',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSA,
                    label: 'BSA, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSA,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSACL,
                    label: 'BSA Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSACL,
                    )})`,
                  },
                ],
              },
              {
                id: 'BARE_SOIL_BEFORE',
                label: 'Bare Soil Before',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSB,
                    label: 'BSB, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSB,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSBCL,
                    label: 'BSB Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSBCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'CROPPING_SEASONS',
                label: 'Cropping Seasons',
                type: 'group',
                items: [
                  {
                    id: 'clms_vlcc_cropping-seasons_europe_10m_yearly_v1',
                    label: 'CPCSY, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      'clms_vlcc_cropping-seasons_europe_10m_yearly_v1',
                    )})`,
                  },
                ],
              },
              {
                id: 'CROPPING_SEASONS_TYPES',
                label: 'Cropping Seasons Types',
                type: 'group',
                items: [
                  {
                    id: 'clms_vlcc_cropping-seasons-types_europe_10m_yearly_v1',
                    label: 'CPCST, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      'clms_vlcc_cropping-seasons-types_europe_10m_yearly_v1',
                    )})`,
                  },
                ],
              },
              {
                id: 'FALLOW_LAND_DURATION',
                label: 'Fallow Land Duration',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLD,
                    label: 'FLD, Europe, 10m, Yearly, (2021–2023), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLD,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLDCL,
                    label: 'FLD Confidence Layer, Europe, 10m, Yearly, (2021–2023), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLDCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'FALLOW_LAND_PRESENCE',
                label: 'Fallow Land Presence',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLP,
                    label: 'FLP, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLP,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLPCL,
                    label: 'FLP Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLPCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'MAIN_CROP_DURATION',
                label: 'Main Crop Duration',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCD,
                    label: 'CPMCD, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCD,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCDCL,
                    label: 'CPMCD Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCDCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'MAIN_CROP_EMERGENCE',
                label: 'Main Crop Emergence',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCE,
                    label: 'CPMCE, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCE,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCECL,
                    label: 'CPMCE Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCECL,
                    )})`,
                  },
                ],
              },
              {
                id: 'MAIN_CROP_HARVEST',
                label: 'Main Crop Harvest',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCH,
                    label: 'CPMCH, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCH,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCHCL,
                    label: 'CPMCH Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCHCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'SECONDARY_CROP_DURATION',
                label: 'Secondary Crop Duration',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPSCD,
                    label: 'CPSCD, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPSCD,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPSCDCL,
                    label: 'CPSCD Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPSCDCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'SECONDARY_CROP_EMERGENCE',
                label: 'Secondary Crop Emergence',
                type: 'group',
                items: [
                  {
                    id: 'clms_vlcc_secondary-crop-emergence_europe_10m_yearly_v1',
                    label: 'SCE, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      'clms_vlcc_secondary-crop-emergence_europe_10m_yearly_v1',
                    )})`,
                  },
                ],
              },
              {
                id: 'SECONDARY_CROP_TYPES',
                label: 'Secondary Crop Types',
                type: 'group',
                items: [
                  {
                    id: 'clms_vlcc_secondary-crop-types_europe_10m_yearly_v1',
                    label: 'CPSCT, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      'clms_vlcc_secondary-crop-types_europe_10m_yearly_v1',
                    )})`,
                  },
                ],
              },
            ],
          },
          {
            id: 'CROP_TYPES',
            label: 'Crop Types',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'crop_types',
            )})`,
            items: [
              {
                id: 'CROP_TYPES_GROUP',
                label: 'Crop Types',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTY,
                    label: 'CTY, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTY,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTYCL,
                    label: 'CTY Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTYCL,
                    )})`,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'DYNAMIC_LAND_COVER',
        label: 'Dynamic Land Cover',
        type: 'instrument',
        supportsCloudCover: false,
        customFilterExpression: `(${FilterElement.Attribute(
          ODataAttributes.productType,
          ODataFilterOperator.eq,
          'dynamic_land_cover',
        )})`,
        items: [
          {
            id: 'lc_global_100m_yearly_v3',
            label: 'Global, Yearly, 100m, (2015–2019), V3',
            type: 'productType',
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.datasetIdentifier,
              ODataFilterOperator.eq,
              'lc_global_100m_yearly_v3',
            )})`,
          },
          {
            id: 'lcm_global_10m_yearly_v1',
            label: 'LCM Global, Yearly, 10m, 2020, V1',
            type: 'productType',
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.datasetIdentifier,
              ODataFilterOperator.eq,
              'lcm_global_10m_yearly_v1',
            )})`,
          },
          {
            id: 'tcd_pantropical_10m_yearly_v1',
            label: 'TCD Pan-tropical, Yearly, 10m, 2020, V1',
            type: 'productType',
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.datasetIdentifier,
              ODataFilterOperator.eq,
              'tcd_pantropical_10m_yearly_v1',
            )})`,
          },
        ],
      },
      {
        id: 'GRASSLANDS',
        label: 'Grasslands',
        type: 'group',
        items: [
          {
            id: 'GRASSLAND_AND_HERBACEOUS',
            label: 'Grassland and Herbaceous',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'grassland_and_herbaceous',
            )})`,
            items: [
              {
                id: 'GRASSLAND',
                label: 'Grassland',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRA,
                    label: 'GRA, Europe, 10m, yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRA,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'GRA, Europe, 100m, yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRACL,
                    label: 'GRA Confidence Layer, Europe, 10m, yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRACL,
                    )})`,
                  },
                ],
              },
              {
                id: 'GRASSLAND_CHANGE',
                label: 'Grassland Change',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRAC,
                    label: 'GRAC, Europe, 20m, 3-yearly, V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRAC,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRACCL,
                    label: 'GRAC Confidence Layer, Europe, 20m, 3-yearly, V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRACCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'PLOUGHING_INDICATOR',
                label: 'Ploughing Indicator',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'PLOUGH, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                ],
              },
              {
                id: 'HERBACEOUS_COVER',
                label: 'Herbaceous Cover',
                type: 'group',
                items: [
                  {
                    id: 'clms_vlcc_herbaceous-cover_europe_10m_yearly_v1',
                    label: 'HER, Europe, 10m, yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      'clms_vlcc_herbaceous-cover_europe_10m_yearly_v1',
                    )})`,
                  },
                ],
              },
            ],
          },
          {
            id: 'GRASSLAND_MOWING_EVENTS',
            label: 'Grassland Mowing Events',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'grassland_mowing_events',
            )})`,
            items: [
              {
                id: 'GRASSLAND_MOWING_DATES',
                label: 'Grassland Mowing Dates',
                type: 'group',
                items: [
                  {
                    id: 'clms_vlcc_grassland-mowing-dates_europe_10m_yearly_v1',
                    label: 'GRAMD, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      'clms_vlcc_grassland-mowing-dates_europe_10m_yearly_v1',
                    )})`,
                  },
                ],
              },
              {
                id: 'GRASSLAND_MOWING_EVENTS_GROUP',
                label: 'Grassland Mowing Events',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRAME,
                    label: 'GRAME, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRAME,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRAMECL,
                    label: 'GRAME Confidence Layer, Europe, 10m, Yearly, (2017–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRAMECL,
                    )})`,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'TREE_COVER_AND_FORESTS',
        label: 'Tree Cover and Forests',
        type: 'group',
        items: [
          {
            id: 'DOMINANT_LEAF_TYPE',
            label: 'Dominant Leaf Type',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'dominant_leaf_type',
            )})`,
            items: [
              {
                id: 'BROADLEAVED_COVER_DENSITY',
                label: 'Broadleaved Cover Density',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_BROADLEAVED_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'BCD, Europe, 100m, Yearly, (2018–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_BROADLEAVED_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                ],
              },
              {
                id: 'CONIFEROUS_COVER_DENSITY',
                label: 'Coniferous Cover Density',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_CONIFEROUS_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'CCD, Europe, 100m, Yearly, (2018–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_CONIFEROUS_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                ],
              },
              {
                id: 'DOMINANT_LEAF_TYPE_GROUP',
                label: 'Dominant Leaf Type',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLT,
                    label: 'DLT, Europe, 10m, Yearly, (2018–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLT,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLTCL,
                    label: 'DLT Confidence Layer, Europe, 10m, Yearly, (2018–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLTCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'DOMINANT_LEAF_TYPE_CHANGE',
                label: 'Dominant Leaf Type Change',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_DLTC_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'Dominant Leaf Type Change, Europe, 20m, 3-yearly, V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_DLTC_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                ],
              },
            ],
          },
          {
            id: 'FOREST_TYPE',
            label: 'Forest Type',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'forest_type',
            )})`,
            items: [
              {
                id: 'FOREST_TYPE_GROUP',
                label: 'Forest Type',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'FTY, Europe, 10m, 3-yearly, (2018–2021), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_100M_3YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'FTY, Europe, 100m, 3-yearly, (2018–2021), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_100M_3YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                ],
              },
              {
                id: 'FOREST_ADDITIONAL_SUPPORT_LAYER_GROUP',
                label: 'Forest Additional Support Layer',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_FOREST_ADDITIONAL_SUPPORT_LAYER_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'FADSL, Europe, 10m, 3-yearly, (2018–2021), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_FOREST_ADDITIONAL_SUPPORT_LAYER_EUROPE_10M_3YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                ],
              },
            ],
          },
          {
            id: 'TREE_COVER_DENSITY',
            label: 'Tree Cover Density',
            type: 'instrument',
            supportsCloudCover: false,
            customFilterExpression: `(${FilterElement.Attribute(
              ODataAttributes.productType,
              ODataFilterOperator.eq,
              'tree_cover_density',
            )})`,
            items: [
              {
                id: 'TREE_COVER_DENSITY_PRODUCT',
                label: 'Tree Cover Density',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCD,
                    label: 'TCD, Europe, 10m, yearly, (2018–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCD,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    label: 'TCD, Europe, 100m, yearly, (2018–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_100M_YEARLY_V1_DATASET_IDENTIFIER,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCDCL,
                    label: 'TCD Confidence Layer, Europe, 10m, yearly, (2018–present), V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCDCL,
                    )})`,
                  },
                ],
              },
              {
                id: 'TREE_COVER_PRESENCE_CHANGE',
                label: 'Tree Cover Presence Change',
                type: 'group',
                items: [
                  {
                    id: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPC,
                    label: 'TCPC, Europe, 20m, 3-yearly, V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPC,
                    )})`,
                  },
                  {
                    id: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPCCL,
                    label: 'TCPC Confidence Layer, Europe, 20m, 3-yearly, V1',
                    type: 'productType',
                    customFilterExpression: `(${FilterElement.Attribute(
                      ODataAttributes.datasetIdentifier,
                      ODataFilterOperator.eq,
                      COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPCCL,
                    )})`,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
    additionalFilters: [
      {
        id: AttributeNames.fileFormat,
        render: MultiSelectInput,
        getOptions: () => [
          { value: 'nc', label: 'NetCDF' },
          { value: 'cog', label: 'Cloud Optimized GeoTIFF' },
        ],
      },
      {
        id: AttributeNames.datasetIdentifier,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.datasetIdentifier(),
      },
      {
        id: AttributeNames.productType,
        render: DefaultInput,
        type: 'text',
        placeholder: FormatedAttributeNames.productType(),
      },
    ],
  },
];

function transformToRecursive(collections) {
  return collections.map((collection) => {
    const result = { ...collection };
    result.type = 'collection';
    result.items = [];

    // Transform instruments to items
    if (Array.isArray(collection.instruments)) {
      collection.instruments.forEach((instrument) => {
        const transformedInstrument = { ...instrument };
        transformedInstrument.type = 'instrument';
        transformedInstrument.items = [];

        // Transform groups to items
        if (Array.isArray(instrument.groups)) {
          instrument.groups.forEach((group) => {
            const transformedGroup = { ...group };
            transformedGroup.type = 'group';
            transformedGroup.items = [];

            // Transform product types to items
            if (Array.isArray(group.productTypes)) {
              group.productTypes.forEach((productType) => {
                const transformedProductType = { ...productType };
                transformedProductType.type = 'productType';
                transformedProductType.items = [];
                transformedGroup.items.push(transformedProductType);
              });
            }
            transformedInstrument.items.push(transformedGroup);
          });
          // Transform product types to items
        } else if (Array.isArray(instrument.productTypes)) {
          instrument.productTypes.forEach((productType) => {
            const transformedProductType = { ...productType };
            transformedProductType.type = 'productType';
            transformedProductType.items = [];
            transformedInstrument.items.push(transformedProductType);
          });
        }

        // Remove original product types property
        delete transformedInstrument.productTypes;

        result.items.push(transformedInstrument);
      });
    }

    // Remove original instruments property
    delete result.instruments;

    return result;
  });
}

const recursiveCollections = transformToRecursive(collections);
recursiveCollections.push(...recursiveCollectionCLMS);
recursiveCollections.push(complementaryDataGroup);
export { recursiveCollections };
