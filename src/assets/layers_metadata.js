import moment from 'moment';
import { t } from 'ttag';
import {
  S3SLSTR_CDAS,
  S5_SO2_CDAS,
  S5_HCHO_CDAS,
  S5_CH4_CDAS,
  S5_O3_CDAS,
  S5_NO2_CDAS,
  S5_CO_CDAS,
  S5_AER_AI_CDAS,
  S5_CLOUD_CDAS,
  S2_L1C_CDAS,
  S2_L2A_CDAS,
  S3OLCI_CDAS,
  CDAS_L8_L9_LOTL1,
  DEM_COPERNICUS_30_CDAS,
  DEM_COPERNICUS_90_CDAS,
  S1_CDAS_IW_VVVH,
  S1_CDAS_IW_VV,
  S1_CDAS_EW_HHHV,
  S1_CDAS_EW_HH,
  S1_CDAS_SM_VVVH,
  S1_CDAS_SM_VV,
  S1_CDAS_SM_HHHV,
  S1_CDAS_SM_HH,
  S1_CDAS_IW_HHHV,
  S1_CDAS_IW_HH,
  S1_CDAS_EW_VVVH,
  S1_CDAS_EW_VV,
  S1_MONTHLY_MOSAIC_DH,
  S1_MONTHLY_MOSAIC_IW,
  S3OLCIL2_WATER,
  S3OLCIL2_LAND,
  S3SLSTRL2_CDAS,
  CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION,
  CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
  CDSE_CCM_HR_LANDCOVER_COLLECTION,
  CDSE_CCM_MR_THERMAL_LST_COLLECTION,
  CDSE_CCM_VHR_IMAGE_2018_COLLECTION,
  CDSE_CCM_VHR_IMAGE_2021_COLLECTION,
  CDSE_CCM_VHR_IMAGE_2024_COLLECTION,
  CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION,
  COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL,
  COPERNICUS_CLMS_BURNT_AREA_DAILY,
  COPERNICUS_CLMS_BURNT_AREA_MONTHLY,
  COPERNICUS_CLMS_DMP_1KM_10DAILY,
  COPERNICUS_CLMS_DMP_1KM_10DAILY_RT0,
  COPERNICUS_CLMS_DMP_1KM_10DAILY_RT1,
  COPERNICUS_CLMS_DMP_1KM_10DAILY_RT2,
  COPERNICUS_CLMS_DMP_1KM_10DAILY_RT6,
  COPERNICUS_CLMS_FAPAR_1KM_10DAILY,
  COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT0,
  COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT1,
  COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT2,
  COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT6,
  COPERNICUS_CLMS_LAI_1KM_10DAILY,
  COPERNICUS_CLMS_LAI_1KM_10DAILY_RT0,
  COPERNICUS_CLMS_LAI_1KM_10DAILY_RT1,
  COPERNICUS_CLMS_LAI_1KM_10DAILY_RT2,
  COPERNICUS_CLMS_LAI_1KM_10DAILY_RT6,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT0,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT1,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT2,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT6,
  COPERNICUS_CLMS_FCOVER_1KM_10DAILY,
  COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT0,
  COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT1,
  COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT2,
  COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT6,
  COPERNICUS_CLMS_FCOVER_300M_10DAILY,
  COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT0,
  COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT1,
  COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT2,
  COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT6,
  COPERNICUS_CLMS_GPP_300M_10DAILY_RT0,
  COPERNICUS_CLMS_GPP_300M_10DAILY_RT1,
  COPERNICUS_CLMS_GPP_300M_10DAILY_RT2,
  COPERNICUS_CLMS_GPP_300M_10DAILY_RT6,
  COPERNICUS_CLMS_LAI_300M_10DAILY,
  COPERNICUS_CLMS_LAI_300M_10DAILY_RT0,
  COPERNICUS_CLMS_LAI_300M_10DAILY_RT1,
  COPERNICUS_CLMS_LAI_300M_10DAILY_RT2,
  COPERNICUS_CLMS_LAI_300M_10DAILY_RT6,
  COPERNICUS_CLMS_NPP_300M_10DAILY_RT0,
  COPERNICUS_CLMS_NPP_300M_10DAILY_RT1,
  COPERNICUS_CLMS_NPP_300M_10DAILY_RT2,
  COPERNICUS_CLMS_NPP_300M_10DAILY_RT6,
  COPERNICUS_CLMS_SWI_12_5KM_10DAILY,
  COPERNICUS_CLMS_SWI_12_5KM_DAILY,
  COPERNICUS_CLMS_SWI_1KM_DAILY,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT0,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT1,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT2,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT5,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT6,
  COPERNICUS_CLMS_LST_5KM_10DAILY_V1,
  COPERNICUS_CLMS_LST_5KM_10DAILY_V2,
  COPERNICUS_CLMS_NDVI_1KM_STATS_V3,
  COPERNICUS_CLMS_NDVI_300M_10DAILY_V1,
  COPERNICUS_CLMS_NDVI_300M_10DAILY_V2,
  COPERNICUS_CLMS_SSM_1KM_DAILY_V1,
  COPERNICUS_CLMS_SSM_1KM_DAILY_V2,
  COPERNICUS_CLMS_LSP_300M_YEARLY_V1,
  COPERNICUS_CLMS_LSP_300M_YEARLY_V2,
  COPERNICUS_CLMS_LCC_100M_YEARLY_V3,
  COPERNICUS_CLMS_LST_5KM_HOURLY_V1,
  COPERNICUS_CLMS_LST_5KM_HOURLY_V2,
  COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3,
  COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2,
  COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT0,
  COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT1,
  COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT2,
  COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT6,
  COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0,
  COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT1,
  COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT2,
  COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT5,
  COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT6,
  COPERNICUS_CLMS_WB_300M_10DAILY_V1,
  COPERNICUS_CLMS_WB_1KM_10DAILY_V2,
  COPERNICUS_CLMS_SWE_5KM_DAILY_V1,
  COPERNICUS_CLMS_SWE_5KM_DAILY_V2,
  COPERNICUS_CLMS_SCE_EUROPE_500M_DAILY_V1,
  COPERNICUS_CLMS_SCE_NH_1KM_DAILY_V1,
  COPERNICUS_CLMS_WB_300M_MONTHLY_V2,
  COPERNICUS_CLMS_LIE_500M_DAILY_V1,
  COPERNICUS_CLMS_LIE_250M_DAILY_V2,
  COPERNICUS_CLMS_WB_100M_MONTHLY_V1,
  COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V1,
  COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2,
  COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3,
  COPERNICUS_CLMS_LST_DAILY_CYCLE_GLOBAL_3KM_10DAILY_V3,
  COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2,
  COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1,
  COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1,
  COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1,
  COPERNICUS_CLMS_LCM_10M_YEARLY_V1,
  COPERNICUS_CLMS_TCD_10M_YEARLY_V1,
  COPERNICUS_CLMS_LIE_500M_DAILY_V2,
  COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4,
  COPERNICUS_CLMS_SWI_1KM_DAILY_V2,
  COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4,
  EVOLAND_C01_CONTINUOUS_FOREST_MONITORING,
  EVOLAND_C02_FOREST_DISTURBANCE,
  EVOLAND_C03_FOREST_BIOMASS,
  EVOLAND_C04_COVER_CROP_TYPE,
  EVOLAND_C05_GRASSLAND_CROPLAND_GPP,
  EVOLAND_C06_SMALL_LANDSCAPE_FEATURES,
  EVOLAND_C07_IMPROVED_WATER_BODIES_MAPPING,
  EVOLAND_C08_CONTINUOUS_IMPERVIOUSNESS_MONITORING,
  EVOLAND_C09_AUTOMATED_LAND_USE_MAPPING,
  EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
  EVOLAND_C11_ON_DEMAND_LAND_COVER_MAPPING,
  EVOLAND_C12_TREE_TYPES,
  COPERNICUS_CLMS_BURNT_AREA_DAILY_V4,
  COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4,
  COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1,
  COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1,
  COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1,
  CDAS_LANDSAT_MOSAIC,
  COPERNICUS_CLMS_NDVI_300M_10DAILY_V3,
  COPERNICUS_CLMS_LSWT_NRT_GLOBAL_1KM_10DAILY_V1,
  COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1,
  COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1,
  COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2,
  COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_UA_STL_2021_VECTOR,
  COPERNICUS_CLMS_UA_LCU_2018_VECTOR,
  COPERNICUS_CLMS_UA_LCU_2021_VECTOR,
  COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR,
  COPERNICUS_CLMS_PA_LCU_2021_VECTOR,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_UA_BUILDING_HEIGHT_EUROPE_10M_3YEARLY_V1_2021,
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1,
  COPERNICUS_CLMS_DLTC_EUROPE_20M_3YEARLY_V1,
  COPERNICUS_CLMS_DLT_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1,
  COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_SECONDARY_CROP_TYPES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_TYPES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_HERBACEOUS_COVER_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_CPSCE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_FOREST_ADDITIONAL_SUPPORT_LAYER_EUROPE_10M_3YEARLY_V1,
  COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_CLOUD_CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1,
  COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
  COPERNICUS_CLMS_WSI_SAR_WET_SNOW_EUROPE_UTM_60M_DAILY_V2,
  COPERNICUS_CLMS_WSI_WET_DRY_SNOW_EUROPE_UTM_60M_DAILY_V2,
  COPERNICUS_CLMS_WSI_GAP_FILLED_FRACTIONAL_SNOW_COVER_EUROPE_UTM_60M_DAILY_V1,
  COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_WATER_COVER_DURATION_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
  COPERNICUS_CLMS_SWI_1KM_DAILY_V3,
  COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1,
  COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_EOSD_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_EOSV_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_LENGTH_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_LSLOPE_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_MAXD_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_MAXV_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_MINV_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_QFLAG_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_RSLOPE_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_SOSD_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_SOSV_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_SPROD_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
  COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1,
  COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
  COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1,
  COPERNICUS_CLMS_VLCC_BROADLEAVED_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_CONIFEROUS_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_100M_3YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_CLCPLUS_LULUCF_INSTANCE_EUROPE_100M_YEARLY_V1,
  COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
  COPERNICUS_WORLDCOVER_ANNUAL_CLOUDLESS_MOSAIC,
  S3SYNERGY_L2_SYN,
  S3SYNERGY_L2_VG1,
  S3SYNERGY_L2_V10,
} from '../Tools/SearchPanel/dataSourceHandlers/dataSourceConstants';

import {
  getS5AERAIMarkdown,
  getS5CH4Markdown,
  getS5COMarkdown,
  getS5HCHOMarkdown,
  getS5NO2Markdown,
  getS5O3Markdown,
  getS5SO2Markdown,
} from '../Tools/SearchPanel/dataSourceHandlers/DatasourceRenderingComponents/dataSourceTooltips/Sentinel5Tooltip';
import {
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS,
} from '../Tools/SearchPanel/dataSourceHandlers/CLMSVLCCSpecificConst';

const NDVI_LEGEND = {
  type: 'continuous',
  minPosition: -0.2,
  maxPosition: 1.1,
  gradients: [
    { position: -0.2, color: 'rgb(5%,5%,5%)', label: '- 1' },
    { position: -0.1, color: 'rgb(5%,5%,5%)', label: '- 0.5' },
    { position: -0.1, color: 'rgb(75%,75%,75%)' },
    { position: 0, color: 'rgb(75%,75%,75%)', label: '- 0.2' },
    { position: 0, color: 'rgb(86%,86%,86%)' },
    { position: 0.1, color: 'rgb(86%,86%,86%)', label: '- 0.1' },
    { position: 0.1, color: 'rgb(92%,92%,92%)' },
    { position: 0.2, color: 'rgb(92%,92%,92%)', label: ' 0' },
    { position: 0.2, color: 'rgb(100%,98%,80%)' },
    { position: 0.25, color: 'rgb(100%,98%,80%)' },
    { position: 0.25, color: 'rgb(93%,91%,71%)' },
    { position: 0.3, color: 'rgb(93%,91%,71%)' },
    { position: 0.3, color: 'rgb(87%,85%,61%)' },
    { position: 0.35, color: 'rgb(87%,85%,61%)' },
    { position: 0.35, color: 'rgb(80%,78%,51%)' },
    { position: 0.4, color: 'rgb(80%,78%,51%)' },
    { position: 0.4, color: 'rgb(74%,72%,42%)' },
    { position: 0.45, color: 'rgb(74%,72%,42%)' },
    { position: 0.45, color: 'rgb(69%,76%,38%)' },
    { position: 0.5, color: 'rgb(69%,76%,38%)' },
    { position: 0.5, color: 'rgb(64%,80%,35%)' },
    { position: 0.55, color: 'rgb(64%,80%,35%)' },
    { position: 0.55, color: 'rgb(57%,75%,32%)' },
    { position: 0.6, color: 'rgb(57%,75%,32%)', label: ' 0.2' },
    { position: 0.6, color: 'rgb(50%,70%,28%)' },
    { position: 0.65, color: 'rgb(50%,70%,28%)' },
    { position: 0.65, color: 'rgb(44%,64%,25%)' },
    { position: 0.7, color: 'rgb(44%,64%,25%)' },
    { position: 0.7, color: 'rgb(38%,59%,21%)' },
    { position: 0.75, color: 'rgb(38%,59%,21%)' },
    { position: 0.75, color: 'rgb(31%,54%,18%)' },
    { position: 0.8, color: 'rgb(31%,54%,18%)' },
    { position: 0.8, color: 'rgb(25%,49%,14%)' },
    { position: 0.85, color: 'rgb(25%,49%,14%)' },
    { position: 0.85, color: 'rgb(19%,43%,11%)' },
    { position: 0.9, color: 'rgb(19%,43%,11%)' },
    { position: 0.9, color: 'rgb(13%,38%,7%)' },
    { position: 0.95, color: 'rgb(13%,38%,7%)' },
    { position: 0.95, color: 'rgb(6%,33%,4%)' },
    { position: 1.0, color: 'rgb(6%,33%,4%)' },
    { position: 1.0, color: 'rgb(0%,27%,0%)', label: ' 0.6' },
    { position: 1.1, color: 'rgb(0%,27%,0%)', label: ' 1' },
  ],
};

const GRAYSCALE_0_1_LEGEND = {
  type: 'continuous',
  minPosition: 0,
  maxPosition: 1,
  gradients: [
    { position: 0, color: 'rgb(0,0,0)', label: '0' },
    { position: 1, color: 'rgb(255,255,255)', label: ' 1' },
  ],
};

export const PREDEFINED_LAYERS_METADATA = [
  {
    match: [
      { datasourceId: S3SLSTR_CDAS, layerId: 'S1_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'S2_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'S3_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'S4_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'S5_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'S6_VISUALIZED' },
    ],
    legend: GRAYSCALE_0_1_LEGEND,
    description: () =>
      t`# SLSTR VIS/SWIR Bands (S1–S6)\n\nSentinel-3 SLSTR (Sea and Land Surface Temperature Radiometer) captures Top-of-Atmosphere radiances in six solar reflective channels at 500 m resolution: S1 (0.555 µm, vegetation/aerosol), S2 (0.659 µm, NDVI/aerosol), S3 (0.865 µm, NDVI/cloud flagging), S4 (1.375 µm, cirrus detection), S5 (1.61 µm, ice/snow/vegetation), and S6 (2.25 µm, vegetation state). Each band is available in nadir and oblique views, enabling dual-angle observation of land and ocean surfaces. The L1B product contains geolocated, calibrated radiances produced by signal calibration, re-gridding, and cloud flagging.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/slstr-products#SLSTRProducts-L1BProductsS3-SLSTR-Products-L1B).`,
  },
  {
    match: [
      { datasourceId: S3SLSTR_CDAS, layerId: 'S7_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'S8_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'S9_VISUALIZED' },
    ],
    description: () =>
      t`# SLSTR Thermal Infrared Bands (S7–S9)\n\nSentinel-3 SLSTR (Sea and Land Surface Temperature Radiometer) captures Top-of-Atmosphere brightness temperatures in three thermal infrared channels at 1 km resolution: S7 (3.74 µm, sea/land surface temperature and fire detection), S8 (10.85 µm, sea/land surface temperature and fire detection), and S9 (12.0 µm, sea/land surface temperature). Each band is available in nadir and oblique views, enabling dual-angle observation for improved atmospheric correction and surface temperature retrieval. The L1B product contains geolocated, calibrated brightness temperatures produced by signal calibration, re-gridding, and cloud flagging.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/slstr-products#SLSTRProducts-L1BProductsS3-SLSTR-Products-L1B).`,
    legend: {
      type: 'continuous',
      minPosition: 223,
      maxPosition: 323,
      gradients: [
        { position: 223, color: '#002863', label: '<= - 50' },
        { position: 253, color: '#2e82ff', label: '- 20' },
        { position: 263, color: '#80b3ff' },
        { position: 272, color: '#e0edff' },
        { position: 273, color: '#ffffff', label: '0' },
        { position: 274, color: '#fefce7' },
        { position: 283, color: '#FDE191' },
        { position: 293, color: '#f69855', label: '20' },
        { position: 303, color: '#ec6927' },
        { position: 323, color: '#aa2d1d', label: '>= 50 [°C]' },
      ],
    },
  },

  {
    match: [
      { datasourceId: S3SLSTR_CDAS, layerId: 'F1_VISUALIZED' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'F2_VISUALIZED' },
    ],
    legend: {
      type: 'continuous',
      minPosition: 223,
      maxPosition: 373,
      gradients: [
        { position: 223, color: '#003d99', label: '<= -50' },
        { position: 253, color: '#2e82ff' },
        { position: 263, color: '#80b3ff' },
        { position: 273, color: '#ffffff', label: '0' },
        { position: 274, color: '#fefce7' },
        { position: 283, color: '#FDE191' },
        { position: 293, color: '#f69855' },
        { position: 303, color: '#ec6927' },
        { position: 323, color: '#aa2d1d', label: '50' },
        { position: 343, color: '#650401' },
        { position: 373, color: '#3d0200', label: '>= 100 [°C]' },
      ],
    },
    description: () =>
      t`# Thermal IR fire emission bands\n\nSentinel-3 Sea and Land Surface Temperature Instrument (SLSTR) has two dedicated channels (F1 and F2) that aim to detect Land Surface Temperature (LST). F2 Channel, with a central wavelength of 10854 nm measures in the thermal infrared, or TIR. It is very useful for fire and high temperature event monitoring at 1 km resolution.\n\n\n\nMore info [here.](https://sentinel.esa.int/web/sentinel/user-guides/sentinel-3-slstr/overview/geophysical-measurements/land-surface-temperature)`,
  },

  {
    match: [{ datasourceId: S5_CH4_CDAS, layerId: 'CH4_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 1600,
      maxPosition: 2000,
      gradients: [
        { position: 1600, color: '#000080', label: '1600' },
        { position: 1650, color: '#0000ff', label: '1650' },
        { position: 1750, color: '#00ffff', label: '1750' },
        { position: 1850, color: '#ffff00', label: '1850' },
        { position: 1950, color: '#ff0000', label: '1950' },
        { position: 2000, color: '#800000', label: '2000 [ppb]' },
      ],
    },
    description: getS5CH4Markdown,
  },

  {
    match: [{ datasourceId: S5_HCHO_CDAS, layerId: 'HCHO_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 0.001,
      gradients: [
        { position: 0, color: '#000080', label: '0.0' },
        { position: 0.000125, color: '#0000ff', label: '1.25E-4' },
        { position: 0.000375, color: '#00ffff', label: '3.75E-4' },
        { position: 0.000625, color: '#ffff00', label: '6.25E-4' },
        { position: 0.000875, color: '#ff0000', label: '8.75E-4' },
        { position: 0.001, color: '#800000', label: '1E-3 [mol / m^2]' },
      ],
    },
    description: getS5HCHOMarkdown,
  },

  {
    match: [{ datasourceId: S5_SO2_CDAS, layerId: 'SO2_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 0.01,
      gradients: [
        { position: 0, color: '#000080', label: '0.0' },
        { position: 0.00125, color: '#0000ff', label: '1.25E-3' },
        { position: 0.00375, color: '#00ffff', label: '3.75E-3' },
        { position: 0.00625, color: '#ffff00', label: '6.25E-3' },
        { position: 0.00875, color: '#ff0000', label: '8.75E-3' },
        { position: 0.01, color: '#800000', label: '1E-2 [mol / m^2]' },
      ],
    },
    description: getS5SO2Markdown,
  },

  {
    match: [{ datasourceId: S5_O3_CDAS, layerId: 'O3_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 0.36,
      gradients: [
        { position: 0, color: '#000080', label: '0.0' },
        { position: 0.045, color: '#0000ff', label: '0.045' },
        { position: 0.135, color: '#00ffff', label: '0.135' },
        { position: 0.225, color: '#ffff00', label: '0.225' },
        { position: 0.315, color: '#ff0000', label: '0.315' },
        { position: 0.36, color: '#800000', label: '0.36 [mol / m^2]' },
      ],
    },
    description: getS5O3Markdown,
  },

  {
    match: [{ datasourceId: S5_NO2_CDAS, layerId: 'NO2_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 0.0001,
      gradients: [
        { position: 0, color: '#000080', label: '0.0' },
        { position: 0.0000125, color: '#0000ff', label: '1.25E-5' },
        { position: 0.0000375, color: '#00ffff', label: '3.75E-5' },
        { position: 0.0000625, color: '#ffff00', label: '6.25E-5' },
        { position: 0.0000875, color: '#ff0000', label: '8.75E-5' },
        { position: 0.0001, color: '#800000', label: '1.0E-4 [mol / m^2]' },
      ],
    },
    description: getS5NO2Markdown,
  },

  {
    match: [{ datasourceId: S5_CO_CDAS, layerId: 'CO_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 0.1,
      gradients: [
        { position: 0, color: '#000080', label: '0.0' },
        { position: 0.0125, color: '#0000ff', label: '0.0125' },
        { position: 0.0375, color: '#00ffff', label: '0.0375' },
        { position: 0.0625, color: '#ffff00', label: '0.0625' },
        { position: 0.0875, color: '#ff0000', label: '0.0875' },
        { position: 0.1, color: '#800000', label: '0.1 [mol / m^2]' },
      ],
    },
    description: getS5COMarkdown,
  },

  {
    match: [
      { datasourceId: S5_AER_AI_CDAS, layerId: 'AER_AI_340_AND_380_VISUALIZED' },
      { datasourceId: S5_AER_AI_CDAS, layerId: 'AER_AI_354_AND_388_VISUALIZED' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -1.0,
      maxPosition: 5.0,
      gradients: [
        { position: -1.0, color: '#000080', label: '-1.0' },
        { position: -0.25, color: '#0000ff', label: '-0.25' },
        { position: 1.25, color: '#00ffff', label: '1.25' },
        { position: 2.75, color: '#ffff00', label: '2.75' },
        { position: 4.25, color: '#ff0000', label: '4.25' },
        { position: 5, color: '#800000', label: '5' },
      ],
    },
    description: getS5AERAIMarkdown,
  },

  {
    match: [{ datasourceId: S5_CLOUD_CDAS, layerId: 'CLOUD_BASE_HEIGHT_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 20000,
      gradients: [
        { position: 0, color: '#000080', label: '0' },
        { position: 2500, color: '#0000ff', label: '2500' },
        { position: 7500, color: '#00ffff', label: '7500' },
        { position: 12500, color: '#ffff00', label: '12500' },
        { position: 17500, color: '#ff0000', label: '17500' },
        { position: 20000, color: '#800000', label: '20000 [m]' },
      ],
    },
    description: () => t`# Cloud base height\n\nHeight of cloud base measured in meters (m).`,
  },

  {
    match: [{ datasourceId: S5_CLOUD_CDAS, layerId: 'CLOUD_BASE_PRESSURE_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 10000.0,
      maxPosition: 110000.0,
      gradients: [
        { position: 10000, color: '#000080', label: '10000' },
        { position: 22500, color: '#0000ff', label: '22500' },
        { position: 47500, color: '#00ffff', label: '47500' },
        { position: 72500, color: '#ffff00', label: '72500' },
        { position: 97500, color: '#ff0000', label: '97500' },
        { position: 110000, color: '#800000', label: '110000 [Pa]' },
      ],
    },
    description: () => t`# Cloud base pressure\n\nPressure measured at cloud base in Pascal (Pa).`,
  },

  {
    match: [{ datasourceId: S5_CLOUD_CDAS, layerId: 'CLOUD_FRACTION_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 1.0,
      gradients: [
        { position: 0, color: '#000080', label: '0' },
        { position: 0.125, color: '#0000ff', label: '0.125' },
        { position: 0.375, color: '#00ffff', label: '0.375' },
        { position: 0.625, color: '#ffff00', label: '0.625' },
        { position: 0.875, color: '#ff0000', label: '0.875' },
        { position: 1, color: '#800000', label: '1' },
      ],
    },
    description: () =>
      t`# Effective radiometric cloud fraction\n\nEffective radiometric cloud fraction represents the portion of the Earth's surface covered by clouds, divided by the total surface. Clouds have shielding, albedo, and in-cloud absorption effects on trace gas retrieval. The effective radiometric cloud fraction is an important parameter to correct these effects.`,
  },

  {
    match: [{ datasourceId: S5_CLOUD_CDAS, layerId: 'CLOUD_OPTICAL_THICKNESS_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 250.0,
      gradients: [
        { position: 0, color: '#000080', label: '0' },
        { position: 30, color: '#0000ff', label: '30' },
        { position: 95, color: '#00ffff', label: '95' },
        { position: 155, color: '#ffff00', label: '155' },
        { position: 220, color: '#ff0000', label: '220' },
        { position: 250, color: '#800000', label: '250' },
      ],
    },
    description: () =>
      t`# Cloud optical thickness\n\nThe cloud thickness is a key parameter to characterise optical properties of clouds. It is a measure of how much sunlight passes through the cloud to reach Earth's surface. The higher a cloud's optical thickness, the more sunlight the cloud is scattering and reflecting. Dark blue shows where there are low cloud optical thickness values and red shows larger cloud optical thickness.`,
  },

  {
    match: [{ datasourceId: S5_CLOUD_CDAS, layerId: 'CLOUD_TOP_HEIGHT_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 0.0,
      maxPosition: 20000.0,
      gradients: [
        { position: 0, color: '#000080', label: '0' },
        { position: 2500, color: '#0000ff', label: '2500' },
        { position: 7500, color: '#00ffff', label: '7500' },
        { position: 12500, color: '#ffff00', label: '12500' },
        { position: 17500, color: '#ff0000', label: '17500' },
        { position: 20000, color: '#800000', label: '20000 [m]' },
      ],
    },
    description: () => t`# Cloud top height\n\nHeight of cloud top measured in meters (m).`,
  },

  {
    match: [{ datasourceId: S5_CLOUD_CDAS, layerId: 'CLOUD_TOP_PRESSURE_VISUALIZED' }],
    legend: {
      type: 'continuous',
      minPosition: 10000.0,
      maxPosition: 110000.0,
      gradients: [
        { position: 10000, color: '#000080', label: '10000' },
        { position: 22500, color: '#0000ff', label: '22500' },
        { position: 47500, color: '#00ffff', label: '47500' },
        { position: 72500, color: '#ffff00', label: '72500' },
        { position: 97500, color: '#ff0000', label: '97500' },
        { position: 110000, color: '#800000', label: '110000 [Pa]' },
      ],
    },
    description: () => t`# Cloud top pressure\n\nPressure measured at cloud top in Pascal (Pa).`,
  },

  {
    match: [{ datasourceId: CDAS_L8_L9_LOTL1, layerId: '9_THERMAL' }],
    legend: {
      type: 'continuous',
      minPosition: 223,
      maxPosition: 348,
      gradients: [
        { position: 223, color: '#003d99', label: '<= -50' },
        { position: 253, color: '#2e82ff', label: '-20' },
        { position: 263, color: '#80b3ff', label: '-10' },
        { position: 272, color: '#e0edff' },
        { position: 273, color: '#ffffff', label: '0' },
        { position: 274, color: '#fefce7' },
        { position: 283, color: '#FDE191', label: '10' },
        { position: 293, color: '#f69855', label: '20' },
        { position: 303, color: '#f66927', label: '30' },
        { position: 323, color: '#aa2d1d', label: '50' },
        { position: 342, color: '#650401', label: '90' },
        { position: 348, color: '#3d0200', label: '>= 100 [°C]' },
      ],
    },
    description: () =>
      t`# Thermal band 10\n\nThis thermal visualization is based on band 10 (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). At the central wavelength of 10895 nm it measures in the thermal infrared, or TIR. Instead of measuring the temperature of the air, like weather stations do, band 10 reports on the ground itself, which is often much hotter. Thermal band 10 is useful in providing surface temperatures and is collected with a 100-meter resolution.\n\n\n\nMore info [here](https://www.usgs.gov/faqs/what-are-band-designations-landsat-satellites?qt-news_science_products=0#qt-news_science_products).`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '3_NDVI' },
      { datasourceId: S2_L2A_CDAS, layerId: '3_NDVI' },
      { datasourceId: S2_L1C_CDAS, layerId: '6_NDVI' },
      { datasourceId: S2_L2A_CDAS, layerId: '6_NDVI' },
      { datasourceId: S2_L1C_CDAS, layerId: '5_NDVI' },
      { datasourceId: S2_L2A_CDAS, layerId: '5_NDVI' },
      { datasourceId: S2_L1C_CDAS, layerId: '3_NDVI' },
      { datasourceId: S2_L2A_CDAS, layerId: '3_NDVI' },
      { datasourceId: S2_L1C_CDAS, layerId: 'NORMALIZED-DIFFERENCE-VEGETATION-INDEX-NDVI' },
      { datasourceId: S2_L2A_CDAS, layerId: 'NORMALIZED-DIFFERENCE-VEGETATION-INDEX-NDVI' },
      { datasourceId: CDAS_L8_L9_LOTL1, layerId: '5_NDVI' },
      { datasourceId: COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC, layerId: 'NDVI' },
      { datasourceId: COPERNICUS_WORLDCOVER_ANNUAL_CLOUDLESS_MOSAIC, layerId: 'NDVI' },
    ],
    legend: NDVI_LEGEND,
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1).\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/ndvi/).`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '4_EVI' },
      { datasourceId: S2_L2A_CDAS, layerId: '4_EVI' },
    ],
    description: () =>
      t`# Enhanced Vegetation Index (EVI)\n\nThe enhanced vegetation index (EVI) is an 'optimized' vegetation index as it corrects for soil background signals and atmospheric influences. It is very useful in areas of dense canopy cover. The range of values for EVI is -1 to 1, with healthy vegetation generally around 0.20 to 0.80.\n\n\n\n\n\nMore infos [here](https://custom-scripts.sentinel-hub.com/sentinel-2/evi/) and [here.](https://en.wikipedia.org/wiki/Enhanced_vegetation_index)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '5_ARVI', themeId: 'FORESTRY' },
      { datasourceId: S2_L2A_CDAS, layerId: '5_ARVI', themeId: 'FORESTRY' },
    ],
    description: () =>
      t`# Atmospherically Resistant Vegetation Index (ARVI)\n\nThe Atmospherically Resistant Vegetation Index (ARVI) is a vegetation index that minimizes the effects of atmospheric scattering. It is most useful for regions with high content of atmospheric aerosol (fog, dust, smoke, air pollution). The range for an ARVI is -1 to 1 where green vegetation generally falls between values of 0.20 to 0.80.\n\n\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/arvi/) and [here.](https://eos.com/blog/6-spectral-indexes-on-top-of-ndvi-to-make-your-vegetation-analysis-complete/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '6_SAVI', themeId: 'FORESTRY' },
      { datasourceId: S2_L2A_CDAS, layerId: '6_SAVI', themeId: 'FORESTRY' },
      { datasourceId: S2_L1C_CDAS, layerId: 'SAVI', themeId: 'AGRICULTURE' },
      { datasourceId: S2_L2A_CDAS, layerId: 'SAVI', themeId: 'AGRICULTURE' },
    ],
    description: () =>
      t`# Soil Adjusted Vegetation Index (SAVI)\n\n The Soil Adjusted Vegetation Index is similar to Normalized Difference Vegetation Index (NDVI) but is used in areas where vegetative cover is low (< 40%). The index is a transformation technique that minimizes soil brightness influences from spectral vegetation indices involving red and near-infrared (NIR) wavelengths. The index is helpful when analysing young crops, arid regions with sparse vegetation and exposed soil surfaces.\n\n\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/savi/) and [here.](https://eos.com/blog/6-spectral-indexes-on-top-of-ndvi-to-make-your-vegetation-analysis-complete/)`,
  },

  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '7_MARI' },
      { datasourceId: S2_L2A_CDAS, layerId: '7_MARI' },
    ],
    description: () =>
      t`# Modified Anthocyanin Reflectance Index (mARI/ARI2)\n\nAnthocyanins are pigments common in higher plants, causing their red, blue and purple coloration. They provide valuable information about the physiological status of plants, as they are considered indicators of various types of plant stresses. The reflectance of anthocyanin is highest around 550nm. However, the same wavelengths are reflected by chlorophyll as well. To isolate the anthocyanins, the 700nm spectral band, that reflects only chlorophyll and not anthocyanins, is subtracted.\n\nTo correct for leaf density and thickness, the near infrared spectral band (in the recommended wavelengths of 760-800nm), which is related to leaf scattering, is added to the basic ARI index. The new index is called modified ARI or mARI (also ARI2).\n\nmARI values for the examined trees in [this original article](https://custom-scripts.sentinel-hub.com/sentinel-2/mari/) ranged in values from 0 to 8.\n\n\n\n\n\nMore info [here.](https://digitalcommons.unl.edu/cgi/viewcontent.cgi?article=1227&context=natrespapers)`,
  },

  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '4_GREEN_CITY' },
      { datasourceId: S2_L2A_CDAS, layerId: '4_GREEN-CITY' },
    ],

    description: () =>
      t`# Green City Script\n\nThe Green city script aims to raise awareness of green areas in cities around the world. The script takes into account the Normalized Difference Vegetation Index (NDVI) and true color wavelengths; it separates built up areas from vegetated ones, making it useful for detecting urban areas. Built up areas are displayed in grey and vegetation is displayed in green.\n\n\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/green_city/)`,
  },

  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '3_URBAN-CLASSIFIED' },
      { datasourceId: S2_L2A_CDAS, layerId: '3_URBAN-CLASSIFIED' },
    ],

    description: () =>
      t`# Urban Classified Script\n\nThe Urban Classified script aims to detect built up areas by separating them from barren ground, vegetation and water. Areas with a high moisture content are returned in blue; areas indicating built up areas are returned in white; vegetated areas are returned in green; everything else indicates barren ground and is displayed in brown colors.\n\n\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/urban_classified/)`,
  },

  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '5_URBAN-LAND-INFRARED-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '5_URBAN-LAND-INFRARED-COLOR' },
    ],

    description: () =>
      t`# Urban Land Infrared Color Script\n\nThis script, made by Leo Tolari, combines true color visualization with near infrared (NIR) and shortwave infrared (SWIR) wavelengths. The script highlights urban areas better than true color, while still looking natural.\n\n\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/urban_land_infrared/)`,
  },

  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '4_MOISTURE-STRESS' },
      { datasourceId: S2_L2A_CDAS, layerId: '4_MOISTURE-STRESS' },
      { datasourceId: S2_L1C_CDAS, layerId: '9_MOISTURE-STRESS' },
      { datasourceId: S2_L2A_CDAS, layerId: '9_MOISTURE-STRESS' },
    ],

    description: () =>
      t`# NDMI for Moisture Stress\n\nThe Normalized Difference Moisture Index (NDMI) for moisture stress can be used to detect irrigation. For all the index values above 0, knowing the land use and land cover, it is possible to determine whether irrigation has taken place. Knowing the type of crop grown (e.g. citrus crops), it is possible to identify whether irrigation is being effective or not during the crucial growing summer season, as well as find out if some parts of the farm are being under or over-irrigated.\n\n\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/ndmi_special/#)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '5-MOISTURE-INDEX1' },
      { datasourceId: S2_L2A_CDAS, layerId: '5-MOISTURE-INDEX1' },
      { datasourceId: S2_L1C_CDAS, layerId: '5-MOISTURE-INDEX1' },
      { datasourceId: S2_L2A_CDAS, layerId: '5-MOISTURE-INDEX1' },
      { datasourceId: S2_L1C_CDAS, layerId: 'MOISTURE-INDEX' },
      { datasourceId: S2_L2A_CDAS, layerId: 'MOISTURE-INDEX' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_MOISTURE-INDEX' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_MOISTURE-INDEX' },
      { datasourceId: S2_L1C_CDAS, layerId: '99_MOISTURE-INDEX' },
      { datasourceId: S2_L2A_CDAS, layerId: '99_MOISTURE-INDEX' },
      { datasourceId: CDAS_L8_L9_LOTL1, layerId: '8_NDMI' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -0.8,
      maxPosition: 0.8,
      gradients: [
        { position: -0.8, color: 'rgb(50%,0%,0%)', label: '< -0.8' },
        { position: -0.64, color: 'rgb(100%,0%,0%)', label: '-0.24' },
        { position: -0.32, color: 'rgb(100%,100%,0%)', label: '-0.032' },
        { position: 0, label: '0' },
        { position: 0.32, color: 'rgb(0%,100%,100%)', label: '0.032' },
        { position: 0.64, color: 'rgb(0%,0%,100%)', label: '0.24' },
        { position: 0.8, color: 'rgb(0%,0%,50%)', label: '> 0.8' },
      ],
    },
    description: () =>
      t`# Normalized Difference Moisture Index (NDMI)\n\nThe normalized difference moisture Index (NDMI) is used to determine vegetation water content and monitor droughts. The value range of the NDMI is -1 to 1. Negative values of NDMI (values approaching -1) correspond to barren soil. Values around zero (-0.2 to 0.4) generally correspond to water stress. High, positive values represent high canopy without water stress (approximately 0.4 to 1).\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/ndmi/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '7-NDWI' },
      { datasourceId: S2_L2A_CDAS, layerId: '7-NDWI' },
      { datasourceId: S2_L1C_CDAS, layerId: '7-NDWI' },
      { datasourceId: S2_L2A_CDAS, layerId: '7-NDWI' },
      { datasourceId: S2_L1C_CDAS, layerId: '3_NDWI' },
      { datasourceId: S2_L2A_CDAS, layerId: '3_NDWI' },
      { datasourceId: CDAS_L8_L9_LOTL1, layerId: '7_NDWI' },
      { datasourceId: COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC, layerId: 'NDWI' },
      { datasourceId: COPERNICUS_WORLDCOVER_ANNUAL_CLOUDLESS_MOSAIC, layerId: 'NDWI' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -0.8,
      maxPosition: 0.8,
      gradients: [
        { position: -0.8, color: 'rgb(0%,100%,0%)', label: '< -0.8' },
        { position: 0, color: 'rgb(100%,100%,100%)', label: '0' },
        { position: 0.8, color: 'rgb(0%,0%,100%)', label: '0.8' },
      ],
    },
    description: () =>
      t`# Normalized Difference Water Index (NDWI)\n\nThe normalized difference water index is most appropriate for water body mapping. Values of water bodies are larger than 0.5. Vegetation has smaller values. Built-up features have positive values between zero and 0.2.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/ndwi/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '1_FALSE-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '1_FALSE-COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_FALSE_COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_FALSE_COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_FALSE_COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_FALSE_COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: 'FALSE-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: 'FALSE-COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_FALSE-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_FALSE-COLOR' },
      { datasourceId: S3SLSTR_CDAS, layerId: 'FALSE_COLOR' },
    ],
    description: () =>
      t`# False color composite\n\nA false color composite uses at least one non-visible wavelength to image Earth. The false color composite using near infrared, red and green bands is very popular (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). The false colour composite is most commonly used to assess plant density and health, since plants reflect near infrared and green light, while they absorb red. Cities and exposed ground are grey or tan, and water appears blue or black.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/false_color_infrared/) and [here.](https://eo.belspo.be/en/colour-composites)`,
  },
  {
    match: [{ datasourceId: CDAS_L8_L9_LOTL1, layerId: '4_FALSE_COLOR' }],
    description: () =>
      t`# False color composite\n\nA false color composite uses at least one non-visible wavelength to image Earth. The false color composite using near infrared, red and green bands is very popular (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). The false colour composite is most commonly used to assess plant density and health, since plants reflect near infrared and green light, while they absorb red. Cities and exposed ground are grey or tan, and water appears blue or black.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/false_color_infrared/).`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '1_TRUE_COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '1_TRUE_COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '1_TRUE_COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '1_TRUE_COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: 'TRUE-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: 'TRUE-COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '1_TRUE-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '1_TRUE-COLOR' },
      { datasourceId: S3OLCI_CDAS, layerId: '1_TRUE-COLOR' },
    ],
    description: () =>
      t`# True color optimized\n\nThis optimized True color script uses the visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a product with natural colours that represents the Earth as humans would naturally see it. The visualisation uses highlight compression and improves the contrast and color vividness through minor contrast and saturation enhancement.\n\n\n\nMore info for [L1C](https://custom-scripts.sentinel-hub.com/sentinel-2/l1c_optimized/) and for [L2A](https://custom-scripts.sentinel-hub.com/sentinel-2/l2a_optimized/).`,
  },
  {
    match: [{ datasourceId: CDAS_L8_L9_LOTL1, layerId: '1_TRUE_COLOR' }],
    description: () =>
      t`# True color composite\n\nSensors carried by satellites can image Earth in different regions of the electromagnetic spectrum. Each region in the spectrum is referred to as a band. Landsat 8-9 has 11 bands. True color composite uses visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a natural colored product, that is a good representation of the Earth as humans would see it naturally.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/landsat-8/composites/).`,
  },
  {
    match: [{ datasourceId: S3OLCI_CDAS, layerId: '1_TRUE_COLOR' }],
    description: () =>
      t`# True color composite\n\nSensors carried by satellites can image Earth in different regions of the electromagnetic spectrum . Each region in the spectrum is referred to as a band. True color composite uses visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a natural colored product, that is a good representation of the Earth as humans would see it naturally.\n\n\n\nMore info [here.](https://sentinel.esa.int/web/sentinel/user-guides/sentinel-3-olci/overview/heritage)`,
  },
  {
    match: [{ datasourceId: S3OLCI_CDAS, layerId: '3_TRISTIMULUS' }],
    description: () =>
      t`# Tristimulus\n\nThe colours of natural waters differ markedly across the globe, depending on water composition and illumination conditions. Ocean colour instruments measure water-leaving radiance in narrow spectral bands to retrieve water-quality indicators. The true colour of natural waters is derived by calculating tristimulus values — the three primaries (X, Y, Z) that specify a colour stimulus as perceived by the human eye.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-3/tristimulus/).`,
  },
  {
    match: [{ datasourceId: S3OLCI_CDAS, layerId: '4_RGB__17_5_2_' }],
    description: () =>
      t`# RGB (B17, B05, B02)\n\nThis false color composite maps Sentinel-3 OLCI bands B17 (865 nm, near-infrared), B05 (510 nm, cyan-green), and B02 (412.5 nm, violet) into the red, green, and blue display channels respectively. B17 is a near-infrared band used for aerosol and atmospheric correction; placing it in the red channel makes vegetation and land surfaces appear bright red while water remains dark. B05 is sensitive to chlorophyll, sediment, turbidity, and red tide, and B02 captures yellow dissolved organic matter (CDOM) and detrital pigments. The composite is useful for ocean colour analysis, coastal water quality monitoring, and distinguishing turbid or sediment-laden waters from clear ocean.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-3/bands/).`,
  },
  {
    match: [{ datasourceId: S3OLCI_CDAS, layerId: '5_RGB__17_6_3_' }],
    description: () =>
      t`# RGB (B17, B06, B03)\n\nThis false color composite maps Sentinel-3 OLCI bands B17 (865 nm, near-infrared), B06 (560 nm, green), and B03 (442.5 nm, blue) into the red, green, and blue display channels respectively. B17 is a near-infrared band used for aerosol and atmospheric correction; placing it in the red channel makes vegetation and land surfaces appear bright red while water remains dark. B06 is the chlorophyll absorption minimum reference band, and B03 captures chlorophyll absorption and biogeochemical properties. Compared to the B17/B05/B02 composite, the shifted green and blue channels offer a different sensitivity to phytoplankton and dissolved organic matter in coastal and open ocean waters.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-3/bands/).`,
  },
  {
    match: [{ datasourceId: S3OLCI_CDAS, layerId: '6_TRUE-COLOR-HIGLIGHT-OPTIMIZED' }],
    description: () =>
      t`# Enhanced True Color Visualization\n\nThis script uses highlight optimization to avoid burnt out pixels and to even out the exposure. It makes clouds look natural and keep as much visual information as possible. Sentinel-3 OLCI tiles cover large areas, making it possible to observe large cloud formations, such as hurricanes.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-3/true_color_highlight_optimized/)`,
  },
  {
    match: [{ datasourceId: CDAS_L8_L9_LOTL1, layerId: '2_TRUE_COLOR_PANSHARPENED' }],
    description: () =>
      t`# Pansharpened True Color\n\nThe pansharpened true color composite is done by using the usual true color data (red, green and blue (RGB)) and enhancing them by using the panchromatic band 8, or pan band (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). An image from the pan band is similar to black-and-white film: it combines light from the red, green, and blue parts of the spectrum into a single measure of overall visible reflectance. Pansharpened images have 4x the resolution of the usual true color composite, greatly enhancing the usefulness of Landsat imagery.\n\n\n\nMore info [here](https://blog.mapbox.com/pansharpening-for-higher-resolution-in-landsat-live-e4717cd7c356).`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '4-FALSE-COLOR-URBAN' },
      { datasourceId: S2_L2A_CDAS, layerId: '4-FALSE-COLOR-URBAN' },
      { datasourceId: S2_L1C_CDAS, layerId: '4-FALSE-COLOR-URBAN' },
      { datasourceId: S2_L2A_CDAS, layerId: '4-FALSE-COLOR-URBAN' },
      { datasourceId: S2_L1C_CDAS, layerId: 'FALSE-COLOR-URBAN' },
      { datasourceId: S2_L2A_CDAS, layerId: 'FALSE-COLOR-URBAN' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_FALSE-COLOR-URBAN' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_FALSE-COLOR-URBAN' },
    ],

    description: () =>
      t`# False Color Urban composite\n\nThis composite is used to visualise urbanized areas more clearly. Vegetation is visible in shades of green, while urbanized areas are represented by white, grey, or purple. Soils, sand, and minerals are shown in a variety of colors. Snow and ice appear as dark blue, and water as black or blue. Flooded areas are very dark blue and almost black. The composite is useful for detecting wildfires and calderas of volcanoes, as they are displayed in shades of red and yellow.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/false-color-urban-rgb/) and [here.](https://eos.com/false-color/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'FALSE-COLOR-11-8-2' },
      { datasourceId: S2_L2A_CDAS, layerId: 'FALSE-COLOR-11-8-2' },
      { datasourceId: S2_L1C_CDAS, layerId: 'FALSE-COLOR-1182' },
      { datasourceId: S2_L2A_CDAS, layerId: 'FALSE-COLOR-1182' },
      { datasourceId: S2_L1C_CDAS, layerId: '6_AGRICULTURE' },
      { datasourceId: S2_L2A_CDAS, layerId: '6_AGRICULTURE' },
    ],

    description: () =>
      t`# Agriculture composite\n\nThis composite uses short-wave infrared, near-infrared and blue bands to monitor crop health (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). Both short-wave and near infrared bands are particularly good at highlighting dense vegetation, which appears dark green in the composite. Crops appear in a vibrant green and bare earth appears magenta.\n\n\n\nMore info [here](https://eo.belspo.be/en/colour-composites) and [here.](https://gisgeography.com/sentinel-2-bands-combinations/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '5_SNOW-CLASSIFIER' },
      { datasourceId: S2_L2A_CDAS, layerId: '5_SNOW-CLASSIFIER' },
    ],

    description: () =>
      t`# Snow Classifier\n\nThe Snow Classifier algorithm aims to detect snow by classifying pixels based on different brightness and Normalized Difference Snow Index (NDSI) thresholds. Values classified as snow are returned in bright vivid blue. The script can overestimate snow areas over clouds.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/snow_classifier/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '4_ULYSSYS-WATER-QUALITY-VIEWER' },
      { datasourceId: S2_L2A_CDAS, layerId: '4_ULYSSYS-WATER-QUALITY-VIEWER' },
    ],

    description: () =>
      t`# Ulyssys Water Quality Viewer (UWQV)\n\nThe script aims to dynamically visualise the chlorophyll and sediment conditions of water bodies, which are primary indicators of water quality. The chlorophyll content ranges in colors from dark blue (low chlorophyll content) through green to red (high chlorophyll content). Sediment concentrations are colored brown; opaque brown indicates high sediment content.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/ulyssys_water_quality_viewer/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '6-SWIR' },
      { datasourceId: S2_L2A_CDAS, layerId: '6-SWIR' },
      { datasourceId: S2_L1C_CDAS, layerId: '6-SWIR' },
      { datasourceId: S2_L2A_CDAS, layerId: '6-SWIR' },
      { datasourceId: S2_L1C_CDAS, layerId: '5_SWIR' },
      { datasourceId: S2_L2A_CDAS, layerId: '5_SWIR' },
      { datasourceId: S2_L1C_CDAS, layerId: 'SWIR' },
      { datasourceId: S2_L2A_CDAS, layerId: 'SWIR' },
    ],
    description: () =>
      t`# Short wave infrared composite (SWIR)\n\nShort wave infrared (SWIR) measurements can help scientists estimate how much water is present in plants and soil, as water absorbs SWIR wavelengths. Short wave infrared bands (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands) are also useful for distinguishing between cloud types (water clouds versus ice clouds), snow and ice, all of which appear white in visible light. In this composite vegetation appears in shades of green, soils and built-up areas are in various shades of brown, and water appears black. Newly burned land reflects strongly in SWIR bands, making them valuable for mapping fire damages. Each rock type reflects shortwave infrared light differently, making it possible to map out geology by comparing reflected SWIR light.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/swir-rgb/)`,
  },
  // Kuva Space (CCM Hyperspectral) copies of the shared descriptions, without the external links.
  {
    match: [
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, layerId: 'NDVI' },
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION, layerId: 'NDVI' },
    ],
    legend: NDVI_LEGEND,
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1).`,
  },
  {
    match: [
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, layerId: 'NDWI' },
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION, layerId: 'NDWI' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -0.8,
      maxPosition: 0.8,
      gradients: [
        { position: -0.8, color: 'rgb(0%,100%,0%)', label: '< -0.8' },
        { position: 0, color: 'rgb(100%,100%,100%)', label: '0' },
        { position: 0.8, color: 'rgb(0%,0%,100%)', label: '0.8' },
      ],
    },
    description: () =>
      t`# Normalized Difference Water Index (NDWI)\n\nThe normalized difference water index is most appropriate for water body mapping. Values of water bodies are larger than 0.5. Vegetation has smaller values. Built-up features have positive values between zero and 0.2.`,
  },
  {
    match: [
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, layerId: 'FALSE-COLOR' },
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION, layerId: 'FALSE-COLOR' },
    ],
    description: () =>
      t`# False color composite\n\nA false color composite uses at least one non-visible wavelength to image Earth. The false color composite using near infrared, red and green bands is very popular (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). The false colour composite is most commonly used to assess plant density and health, since plants reflect near infrared and green light, while they absorb red. Cities and exposed ground are grey or tan, and water appears blue or black.`,
  },
  {
    match: [
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, layerId: 'TRUE-COLOR' },
      { datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION, layerId: 'TRUE-COLOR' },
    ],
    description: () =>
      t`# True color optimized\n\nThis optimized True color script uses the visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a product with natural colours that represents the Earth as humans would naturally see it. The visualisation uses highlight compression and improves the contrast and color vividness through minor contrast and saturation enhancement.`,
  },
  {
    match: [{ datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, layerId: 'SWIR' }],
    description: () =>
      t`# Short wave infrared composite (SWIR)\n\nShort wave infrared (SWIR) measurements can help scientists estimate how much water is present in plants and soil, as water absorbs SWIR wavelengths. Short wave infrared bands (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands) are also useful for distinguishing between cloud types (water clouds versus ice clouds), snow and ice, all of which appear white in visible light. In this composite vegetation appears in shades of green, soils and built-up areas are in various shades of brown, and water appears black. Newly burned land reflects strongly in SWIR bands, making them valuable for mapping fire damages. Each rock type reflects shortwave infrared light differently, making it possible to map out geology by comparing reflected SWIR light.`,
  },
  {
    match: [{ datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, layerId: 'NDCI' }],
    description: () =>
      t`# Normalized Difference Chlorophyll Index (NDCI)\n\nNormalized Difference Chlorophyll Index (NDCI) estimates chlorophyll-a levels in water using red and red-edge reflectance. Higher values generally indicate more chlorophyll and potentially greater algal activity.`,
  },
  // Kuva Space Landcover: no `legend` here on purpose, so the legend comes from the configuration
  // (eaf203c5-..., layer LAND-COVER, Advanced settings) and follows any change Kuva Space makes there.
  {
    match: [{ datasourceId: CDSE_CCM_HR_LANDCOVER_COLLECTION, layerId: 'LAND-COVER' }],
    description: () =>
      t`# Land cover\n\nLand cover classification map provided by Kuva Space. Each pixel is assigned to one land cover class, as listed in the legend. Pixels covered by clouds are shown separately.`,
  },
  {
    match: [{ datasourceId: CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION, layerId: 'MNDWI' }],
    description: () =>
      t`# Modified Normalized Difference Water Index (MNDWI)\n\nModified Normalized Difference Water Index (MNDWI) highlights open water using green and shortwave infrared (SWIR) reflectance. Positive values generally indicate water, while negative values typically represent land, vegetation, or built-up areas.`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '8-NDSI' },
      { datasourceId: S2_L2A_CDAS, layerId: '8-NDSI' },
      { datasourceId: S2_L1C_CDAS, layerId: '8-NDSI' },
      { datasourceId: S2_L2A_CDAS, layerId: '8-NDSI' },
      { datasourceId: S2_L1C_CDAS, layerId: '4_NDSI' },
      { datasourceId: S2_L2A_CDAS, layerId: '4_NDSI' },
    ],
    description: () =>
      t`# Normalised Difference Snow Index (NDSI)\n\nThe Sentinel-2 normalised difference snow index can be used to differentiate between cloud and snow cover as snow absorbs in the short-wave infrared light, but reflects the visible light, whereas cloud is generally reflective in both wavelengths. Snow cover is represented in bright vivid blue.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/ndsi/).`,
  },
  {
    match: [{ datasourceId: CDAS_L8_L9_LOTL1, layerId: '6_NDSI' }],
    description: () =>
      t`# Normalised Difference Snow Index (NDSI)\n\nThe normalised difference snow index (NDSI) can be used to differentiate between cloud and snow cover as snow absorbs in the short-wave infrared light, but reflects the visible light, whereas cloud is generally reflective in both wavelengths. Snow cover is represented in bright vivid blue.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/ndsi/).`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '3_TONEMAPPED-NATURAL-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '3_TONEMAPPED-NATURAL-COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_HIGHLIGHT-OPTIMIZED-NATURAL-COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_HIGHLIGHT-OPTIMIZED-NATURAL-COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_TONEMAPPED_NATURAL_COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_TONEMAPPED_NATURAL_COLOR' },
      { datasourceId: S2_L1C_CDAS, layerId: '2_TONEMAPPED_NATURAL_COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: '2_TONEMAPPED_NATURAL_COLOR' },
      { datasourceId: CDAS_L8_L9_LOTL1, layerId: '3_TONEMAPPED_NATURAL_COLOR' },
      { datasourceId: S2_L2A_CDAS, layerId: 'HIGHLIGHT-OPTIMIZED-NATURAL-COLOR' },
    ],

    description: () =>
      t`# Highlight Optimized Natural Color\n\nThis script aims to display the Earth in beautiful natural color images. It uses highlight optimization to avoid burnt out pixels and to even out the exposure.\n\n\n\nMore info [here.](https://sentinel-hub.github.io/custom-scripts/sentinel-2/highlight_optimized_natural_color/#)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '3_GEOLOGY-12-8-2' },
      { datasourceId: S2_L2A_CDAS, layerId: '3_GEOLOGY-12-8-2' },
    ],

    description: () =>
      t`# Geology 12, 8, 2 composite\n\nThis composite uses short-wave infrared (SWIR) band 12 to differentiate among different rock types (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). Each rock and mineral type reflects short-wave infrared light differently, making it possible to map out geology by comparing reflected SWIR light. Near infrared (NIR) band 8 highlights vegetation and band 2 detects moisture, both contributing to differentiation of ground materials. The composite is useful for finding geological formations and features (e.g. faults, fractures), lithology (e.g. granite, basalt, etc.) and mining applications.\n\n\n\nMore info [here.](https://www.euspaceimaging.com/wp-content/uploads/2018/06/EUSI-SWIR.pdf)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: '4_GEOLOGY-8-11-12' },
      { datasourceId: S2_L2A_CDAS, layerId: '4_GEOLOGY-8-11-12' },
    ],

    description: () =>
      t`# Geology 8, 11, 12 composite\n\nThis composite uses both short-wave infrared (SWIR) bands 11 and 12 to differentiate among different rock types (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). Each rock and mineral type reflects shortwave infrared light differently, making it possible to map out geology by comparing reflected SWIR light. Near Infrared (NIR) band 8 highlights vegetation, contributing to differentiation of ground materials. Vegetation in the composite appears red. The composite is useful for differentiating vegetation, and land especially geologic features that can be useful for mining and mineral exploration.\n\n\n\nMore info [here.](http://murphygeological.com/new---sentinel-2.html#)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'WILDFIRES-PIERRE-MARKUSE' },
      { datasourceId: S2_L2A_CDAS, layerId: 'WILDFIRES-PIERRE-MARKUSE' },
      { datasourceId: S2_L1C_CDAS, layerId: 'WILDFIRES' },
      { datasourceId: S2_L2A_CDAS, layerId: 'WILDFIRES' },
      { datasourceId: S2_L1C_CDAS, layerId: 'WILDFIRES-NORMAL-MODE' },
      { datasourceId: S2_L2A_CDAS, layerId: 'WILDFIRES-NORMAL-MODE' },
      { datasourceId: S2_L1C_CDAS, layerId: '3-WILDFIRES' },
      { datasourceId: S2_L2A_CDAS, layerId: '3-WILDFIRES' },
    ],

    description: () =>
      t`# Wildfires\n\nThis script, created by Pierre Markuse, visualizes wildfires using Sentinel-2 data. It combines natural color background with some NIR/SWIR data for smoke penetration and more detail, while adding highlights from B11 and B12 to show fires in red and orange colors.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/custom-scripts/sentinel-2/markuse_fire/)`,
  },

  {
    match: [{ datasourceId: CDAS_L8_L9_LOTL1, layerId: '3_WILDFIRES' }],

    description: () =>
      t`# Wildfires\n\nThis script, based on the Pierre Markuse wildfire script, detects and visualizes wildfires using Landsat 8/9 thermal and visible bands. It combines natural color (B2, B3, B4) with thermal band (B10) analysis to detect temperature anomalies and create a red-orange-white glow effect highlighting fire locations.\n\n\n\nMore info [here.](https://github.com/azlinszkysinergise/customscripts_test_az/blob/main/landsat_markuse_fire_v2)`,
  },

  {
    match: [
      { datasourceId: S3OLCI_CDAS, layerId: '1_TRUE_COLOR_ENHANCED' },
      { datasourceId: S3OLCI_CDAS, layerId: '2_ENHANCED-TRUE-COLOR' },
    ],

    description: () =>
      t`# Enhanced True Color\n\nThis script, created by Pierre Markuse, uses multiple bands (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands) and saturation and brightness control to enhance the true color visualization.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-3/enhanced_true_color-2/#)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'BURN-AREA-INDEX-BAI' },
      { datasourceId: S2_L2A_CDAS, layerId: 'BURN-AREA-INDEX-BAI' },
      { datasourceId: S2_L1C_CDAS, layerId: 'BURN-AREA-INDEX' },
      { datasourceId: S2_L2A_CDAS, layerId: 'BURN-AREA-INDEX' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -1,
      maxPosition: 6,
      gradients: [
        { position: 0, color: 'rgb(100%,100%,100%)', label: '-1' },
        { position: 25, color: 'rgb(100%,52.73%,0%)', label: '' },
        { position: 50, color: 'rgb(100%,43.36%,0%)', label: '' },
        { position: 75, color: 'rgb(68.36%,0%,0%)', label: '' },
        { position: 100, color: 'rgb(0%,0%,0%)', label: '6' },
      ],
    },
    description: () =>
      t`# Burned Area Index\n\nBurned Area Index takes advantage of the wider spectrum of Visible, Red-Edge, NIR and SWIR bands.\n\nValues description:()=> The range of values for the index is \`-1\` to \`1\` for burn scars, and \`1\` - \`6\` for active fires. Different fire intensities may result in different thresholds; the current values were calibrated, as per original author, on mostly Mediterranen regions.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/bais2/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'NORMALIZED-BURN-RATIO-NBR' },
      { datasourceId: S2_L2A_CDAS, layerId: 'NORMALIZED-BURN-RATIO-NBR' },
      { datasourceId: S2_L1C_CDAS, layerId: 'NORMALIZED-BURN-RATIO' },
      { datasourceId: S2_L2A_CDAS, layerId: 'NORMALIZED-BURN-RATIO' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -1,
      maxPosition: 1,
      gradients: [
        { position: 0, color: 'rgb(100%,100%,100%)', label: '-1' },
        { position: 25, color: 'rgb(100%,52.73%,0%)', label: '' },
        { position: 50, color: 'rgb(100%,43.36%,0%)', label: '' },
        { position: 75, color: 'rgb(68.36%,0%,0%)', label: '' },
        { position: 100, color: 'rgb(0%,0%,0%)', label: '1' },
      ],
    },
    description: () =>
      t`# Normalized Burn Ratio (NBR)\n\nNormalized Burn Ratio is frequently used to estimate burn severity. It uses near-infrared (NIR) and shortwave-infrared (SWIR) wavelengths. Healthy vegetation has a high reflectance in the near-infrared portion of the spectrum, and a low short-wave infrared reflectance. On the other hand, burned areas have a high shortwave infrared reflectance but low reflectance in the near infrared Darker pixels indicate burned areas.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/custom-scripts/sentinel-2/nbr/).`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'ATMOSPHERIC-PENETRATION' },
      { datasourceId: S2_L2A_CDAS, layerId: 'ATMOSPHERIC-PENETRATION' },
    ],

    description: () =>
      t`# Atmospheric penetration\n\nThis composite uses different bands (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands) in the non-visible part of the electromagnetic spectrum to reduce the influence of the atmosphere in the image. Short wave infrared bands 11 and 12 are highly reflected by the heated areas, making them useful for fire and burned area mapping. Near infrared band 8, is on contrary, highly reflected by vegetation, which signifies absence of fire. Vegetation appears blue, displaying details related to the vegetation vigor. Healthy vegetation is shown in light blue while the stressed, sparse or/and arid vegetation appears in dull blue. Urban features are white, grey, cyan or purple.\n\n\n\nMore info [here.](https://eos.com/atmospheric-penetration/)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'BARREN-SOIL' },
      { datasourceId: S2_L2A_CDAS, layerId: 'BARREN-SOIL' },
      { datasourceId: S2_L1C_CDAS, layerId: '8_BARREN-SOIL' },
      { datasourceId: S2_L2A_CDAS, layerId: '8_BARREN-SOIL' },
    ],

    description: () =>
      t`# Barren Soil Visualization\n\nThe Barren Soil Visualization can be useful for soil mapping, to investigate the location of landslides or the extent of erosion in non-vegetated areas. This visualization shows all vegetation in green and the barren ground in red. Water appears black.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/barren_soil/) and [here.](https://medium.com/sentinel-hub/create-useful-and-beautiful-satellite-images-with-custom-scripts-8ef0e6a474c6)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'TRUE-COLOR-LAVA-FLOW' },
      { datasourceId: S2_L2A_CDAS, layerId: 'TRUE-COLOR-LAVA-FLOW' },
    ],

    description: () =>
      t`# True Color with IR Highlights composite\n\nThis composite enhances the true color visualization by adding the shortwave infrared wavelengths to amplify details. It displays heated areas in red/orange.\n\n\n\nMore info [here.](https://medium.com/sentinel-hub/active-volcanoes-as-seen-from-space-9d1de0133733)`,
  },
  {
    match: [
      { datasourceId: S2_L1C_CDAS, layerId: 'BURNED-AREAS-DETECTION' },
      { datasourceId: S2_L2A_CDAS, layerId: 'BURNED-AREAS-DETECTION' },
    ],

    description: () =>
      t`# Detection of Burned Areas\n\nThis script is used to detect large scale recently burned areas. Pixels colored red highlight burned areas, and all other pixels are returned in true color. The script sometimes overestimates burned areas over water and clouds.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-2/burned_area_ms/)`,
  },
  {
    match: [
      {
        datasourceId: S2_L2A_CDAS,
        layerId: 'SCENE-CLASSIFICATION',
        timeFrom: moment('2022-01-25').utc().startOf('day'),
      },
      {
        datasourceId: S2_L2A_CDAS,
        layerId: 'SCENE-CLASSIFICATION',
        timeFrom: moment('2022-01-25').utc().startOf('day'),
      },
    ],
    legend: {
      type: 'discrete',
      items: [
        {
          color: '#000000',
          label: 'No Data (Missing data)',
        },
        {
          color: '#ff0000',
          label: 'Saturated or defective pixel',
        },
        {
          color: '#2f2f2f',
          label: 'Topographic cast shadows',
        },
        {
          color: '#643200',
          label: 'Cloud shadows',
        },
        {
          color: '#00a000',
          label: 'Vegetation',
        },
        {
          color: '#ffe65a',
          label: 'Not-vegetated',
        },
        {
          color: '#0000ff',
          label: 'Water',
        },
        {
          color: '#808080',
          label: 'Unclassified',
        },
        {
          color: '#c0c0c0',
          label: 'Cloud medium probability',
        },
        {
          color: '#ffffff',
          label: 'Cloud high probability',
        },
        {
          color: '#64c8ff',
          label: 'Thin cirrus',
        },
        {
          color: '#ff96ff',
          label: 'Snow or ice',
        },
      ],
    },
    description: () =>
      t`# Scene classification\n\n\n\nScene classification was developed to distinguish between cloudy pixels, clear pixels and water pixels of Sentinel-2 data and is a result of ESA's Scene classification algorithm. Twelve different classifications are provided including classes of clouds, vegetation, soils/desert, water and snow. It does not constitute a land cover classification map in a strict sense.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/scene-classification/).`,
  },
  {
    match: [
      {
        datasourceId: S2_L2A_CDAS,
        layerId: 'SCENE-CLASSIFICATION',
        timeTo: moment('2022-01-24').utc().endOf('day'),
      },
      {
        datasourceId: S2_L2A_CDAS,
        layerId: 'SCENE-CLASSIFICATION',
        timeTo: moment('2022-01-24').utc().endOf('day'),
      },
    ],
    legend: {
      type: 'discrete',
      items: [
        {
          color: '#000000',
          label: 'No Data (Missing data)',
        },
        {
          color: '#ff0000',
          label: 'Saturated or defective pixel',
        },
        {
          color: '#2f2f2f',
          label: 'Dark features / Shadows ',
        },
        {
          color: '#643200',
          label: 'Cloud shadows',
        },
        {
          color: '#00a000',
          label: 'Vegetation',
        },
        {
          color: '#ffe65a',
          label: 'Not-vegetated',
        },
        {
          color: '#0000ff',
          label: 'Water',
        },
        {
          color: '#808080',
          label: 'Unclassified',
        },
        {
          color: '#c0c0c0',
          label: 'Cloud medium probability',
        },
        {
          color: '#ffffff',
          label: 'Cloud high probability',
        },
        {
          color: '#64c8ff',
          label: 'Thin cirrus',
        },
        {
          color: '#ff96ff',
          label: 'Snow or ice',
        },
      ],
    },
    description: () =>
      t`# Scene classification\n\n\n\nScene classification was developed to distinguish between cloudy pixels, clear pixels and water pixels of Sentinel-2 data and is a result of ESA's Scene classification algorithm. Twelve different classifications are provided including classes of clouds, vegetation, soils/desert, water and snow. It does not constitute a land cover classification map in a strict sense.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/scene-classification/).`,
  },
  {
    match: [
      { datasourceId: S3OLCI_CDAS, layerId: '2_OTCI' },
      { datasourceId: S3OLCI_CDAS, layerId: '3_OTCI' },
    ],
    legend: {
      type: 'continuous',
      gradients: [
        {
          color: '#00007f',
          label: '<= 0',
          position: 0,
        },
        {
          color: '#004ccc',
          label: '1',
          position: 1,
        },
        {
          color: '#ff3333',
          label: '1.8',
          position: 1.8,
        },
        {
          color: '#ffe500',
          label: '2.5',
          position: 2.5,
        },
        {
          color: '#00cc19',
          label: '4',
          position: 4,
        },
        {
          color: '#009933',
          label: '4.5',
          position: 4.5,
        },
        {
          color: '#ffffff',
          label: '5',
          position: 5,
        },
      ],
      maxPosition: 5,
      minPosition: 0,
    },
    description: () =>
      t`# Terrestrial Chlorophyll Index (OTCI)\n\n\n\nThe Terrestrial Chlorophyll Index (OTCI) is estimated based on the chlorophyll content in terrestrial vegetation and can be used to monitor vegetation condition and health. Low OTCI values usually signify water, sand or snow. Extremely high values, displayed with white, usually suggest the absence of chlorophyll as well. They generally represent either bare ground, rock or clouds. The chlorophyll values in between range from red (low chlorophyll values) to dark green (high chlorophyll values) can be used to determine vegetation health.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-3/otci/)`,
  },
  {
    match: [
      { datasourceId: DEM_COPERNICUS_30_CDAS, layerId: '1_TOPOGRAPHIC' },
      { datasourceId: DEM_COPERNICUS_90_CDAS, layerId: '1_TOPOGRAPHIC' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -346,
      maxPosition: 9342,
      gradients: [
        { position: '-333', color: 'rgb(6%,6%,55%)' },
        { position: '0', color: 'rgb(6%,6%,55%)' },
        { position: '0', color: 'rgb(9%,33%,3%)', label: '0' },
        { position: '346', color: 'rgb(9%,33%,3%)' },
        { position: '346', color: 'rgb(12%,37%,8%)' },
        { position: '692', color: 'rgb(12%,37%,8%)' },
        { position: '692', color: 'rgb(15%,41%,13%)', label: '25' },
        { position: '1038', color: 'rgb(15%,41%,13%)' },
        { position: '1038', color: 'rgb(18%,45%,18%)' },
        { position: '1384', color: 'rgb(18%,45%,18%)' },
        { position: '1384', color: 'rgb(21%,49%,23%)' },
        { position: '1730', color: 'rgb(21%,49%,23%)' },
        { position: '1730', color: 'rgb(24%,53%,24%)', label: '100' },
        { position: '2076', color: 'rgb(24%,53%,24%)' },
        { position: '2076', color: 'rgb(30%,58%,25%)' },
        { position: '2422', color: 'rgb(30%,58%,25%)' },
        { position: '2422', color: 'rgb(37%,64%,33%)', label: '300' },
        { position: '2768', color: 'rgb(37%,64%,33%)' },
        { position: '2768', color: 'rgb(45%,70%,40%)' },
        { position: '3114', color: 'rgb(45%,70%,40%)' },
        { position: '3114', color: 'rgb(48%,73%,44%)', label: '500' },
        { position: '3460', color: 'rgb(48%,73%,44%)' },
        { position: '3460', color: 'rgb(52%,76%,48%)' },
        { position: '3806', color: 'rgb(52%,76%,48%)' },
        { position: '3806', color: 'rgb(59%,81%,56%)' },
        { position: '4152', color: 'rgb(59%,81%,56%)' },
        { position: '4152', color: 'rgb(65%,84%,61%)' },
        { position: '4498', color: 'rgb(65%,84%,61%)' },
        { position: '4498', color: 'rgb(67%,87%,63%)' },
        { position: '4844', color: 'rgb(67%,87%,63%)' },
        { position: '4844', color: 'rgb(99%,93%,75%)', label: '1.000' },
        { position: '5190', color: 'rgb(99%,93%,75%)' },
        { position: '5190', color: 'rgb(92%,85%,69%)' },
        { position: '5536', color: 'rgb(92%,85%,69%)' },
        { position: '5536', color: 'rgb(84%,77%,62%)' },
        { position: '5882', color: 'rgb(84%,77%,62%)' },
        { position: '5882', color: 'rgb(76%,69%,54%)' },
        { position: '6228', color: 'rgb(76%,69%,54%)' },
        { position: '6228', color: 'rgb(68%,61%,46%)' },
        { position: '6574', color: 'rgb(68%,61%,46%)' },
        { position: '6574', color: 'rgb(60%,53%,38%)', label: '3.500' },
        { position: '6920', color: 'rgb(60%,53%,38%)' },
        { position: '6920', color: 'rgb(53%,45%,30%)' },
        { position: '7266', color: 'rgb(53%,45%,30%)' },
        { position: '7266', color: 'rgb(45%,38%,22%)' },
        { position: '7612', color: 'rgb(45%,38%,22%)' },
        { position: '7612', color: 'rgb(37%,30%,15%)' },
        { position: '7958', color: 'rgb(37%,30%,15%)' },
        { position: '7958', color: 'rgb(29%,22%,7%)' },
        { position: '8304', color: 'rgb(29%,22%,7%)' },
        { position: '8304', color: 'rgb(90%,90%,90%)', label: '6.000' },
        { position: '8650', color: 'rgb(90%,90%,90%)' },
        { position: '8650', color: 'rgb(95%,95%,95%)' },
        { position: '8996', color: 'rgb(95%,95%,95%)' },
        { position: '8996', color: 'rgb(100%,100%,100%)' },
        { position: '9342', color: 'rgb(100%,100%,100%)', label: '9.000 [m]' },
      ],
    },
    description: () =>
      t`# Topographic Visualization\n\n\n\nThis script returns a visualisation with green colours representing lowland elevations and earth colours as mountainous elevations. The script uses discrete classes rather than the continuous visualisations in the other DEM layers.\n\nIt is possible to set custom min and max values in the evalscript by setting defaultVis to false and setting the min and max variables to the desired values.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/dem/dem-topographic/)`,
  },
  {
    match: [
      { datasourceId: DEM_COPERNICUS_30_CDAS, layerId: 'COLOR' },
      { datasourceId: DEM_COPERNICUS_90_CDAS, layerId: 'COLOR' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -5000,
      maxPosition: 9000,
      gradients: [
        { position: '-4500', color: 'rgb(100%,100%,100%)', label: 'Below Sea Level' },
        { position: '-3000', color: 'rgb(78%,78%,78%)', label: '0' },
        { position: '-2000', color: 'rgb(39%,22%,23%)' },
        { position: '-1000', color: 'rgb(47%,18%,15%)', label: '10' },
        { position: '0', color: 'rgb(54%,29%,15%)' },
        { position: '1000', color: 'rgb(66%,37%,0%)', label: '200' },
        { position: '2000', color: 'rgb(47%,22%,35%)' },
        { position: '3000', color: 'rgb(82%,57%,70%)', label: '400' },
        { position: '4000', color: 'rgb(54%,43%,0%)' },
        { position: '5000', color: 'rgb(47%,54%,70%)', label: '1.000' },
        { position: '6000', color: 'rgb(62%,66%,94%)' },
        { position: '7000', color: 'rgb(74%,78%,98%)', label: '5.000' },
        { position: '8000', color: 'rgb(86%,94%,100%)' },
        { position: '9000', color: 'rgb(100%,100%,100%)', label: '9.000 [m]' },
      ],
    },
    description: () =>
      t`# Color Visualization\n\n\n\nThis script returns a color visualization of a digital elevation model, assigning continuous colors to the elevation borders.\n\nIt is possible to set custom min and max values in the evalscript by setting defaultVis to false and setting the min and max variables to the desired values.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/dem/dem-color/)`,
  },
  {
    match: [
      { datasourceId: DEM_COPERNICUS_30_CDAS, layerId: 'GRAYSCALE' },
      { datasourceId: DEM_COPERNICUS_90_CDAS, layerId: 'GRAYSCALE' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -5000,
      maxPosition: 9000,
      gradients: [
        { position: '-4500', color: 'rgb(35%,35%,35%)', label: 'Below Sea Level' },
        { position: '-3000', color: 'rgb(39%,39%,39%)', label: '0' },
        { position: '-2000', color: 'rgb(43%,43%,43%)' },
        { position: '-1000', color: 'rgb(51%,51%,51%)', label: '10' },
        { position: '0', color: 'rgb(54%,54%,54%)' },
        { position: '1000', color: 'rgb(62%,62%,62%)', label: '200' },
        { position: '2000', color: 'rgb(70%,70%,70%)' },
        { position: '3000', color: 'rgb(78%,78%,78%)', label: '400' },
        { position: '4000', color: 'rgb(84%,84%,84%)' },
        { position: '5000', color: 'rgb(88%,88%,88%)', label: '1.000' },
        { position: '6000', color: 'rgb(92%,92%,92%)' },
        { position: '7000', color: 'rgb(96%,96%,96%)', label: '5.000' },
        { position: '8000', color: 'rgb(98%,98%,98%)' },
        { position: '9000', color: 'rgb(100%,100%,100%)', label: '9.000 [m]' },
      ],
    },
    description: () =>
      t`# Grayscale Visualization\n\n\n\nThis script returns a grayscale visualization of a digital elevation model, assigning continuous colors to the elevation borders.\n\nIt is possible to set custom min and max values in the evalscript by setting defaultVis to false and setting the min and max variables to the desired values.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/dem/dem-grayscale/)`,
  },
  {
    match: [
      { datasourceId: DEM_COPERNICUS_30_CDAS, layerId: 'SEPIA' },
      { datasourceId: DEM_COPERNICUS_90_CDAS, layerId: 'SEPIA' },
    ],
    legend: {
      type: 'continuous',
      minPosition: -5000,
      maxPosition: 9000,
      gradients: [
        { position: '-4500', color: 'rgb(35%,20%,6%)', label: 'Below Sea Level' },
        { position: '-3000', color: 'rgb(39%,22%,6%)', label: '0' },
        { position: '-2000', color: 'rgb(43%,25%,7%)' },
        { position: '-1000', color: 'rgb(51%,29%,9%)', label: '10' },
        { position: '0', color: 'rgb(54%,32%,9%)' },
        { position: '1000', color: 'rgb(62%,36%,11%)', label: '200' },
        { position: '2000', color: 'rgb(70%,41%,12%)' },
        { position: '3000', color: 'rgb(78%,45%,13%)', label: '400' },
        { position: '4000', color: 'rgb(84%,49%,14%)' },
        { position: '5000', color: 'rgb(88%,51%,15%)', label: '1.000' },
        { position: '6000', color: 'rgb(92%,54%,16%)' },
        { position: '7000', color: 'rgb(96%,56%,16%)', label: '5.000' },
        { position: '8000', color: 'rgb(98%,57%,17%)' },
        { position: '9000', color: 'rgb(100%,58%,17%)', label: '9.000 [m]' },
      ],
    },
    description: () =>
      t`# Sepia Visualization\n\n\n\nThis script returns a sepia visualization of a digital elevation model, assigning continuous colors to the elevation borders.\n\nIt is possible to set custom min and max values in the evalscript by setting defaultVis to false and setting the min and max variables to the desired values.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/dem/dem-sepia/)`,
  },
  {
    match: [
      { datasourceId: S1_CDAS_EW_HHHV, layerId: 'ENHANCED-VISUALIZATION-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_HHHV, layerId: 'ENHANCED-VISUALIZATION-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_VVVH, layerId: 'ENHANCED-VISUALIZATION-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_VVVH, layerId: 'ENHANCED-VISUALIZATION-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_HHHV, layerId: 'ENHANCED-VISUALIZATION-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_VVVH, layerId: 'ENHANCED-VISUALIZATION-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_VVVH, layerId: '1_ENHANCED-VISUALIZATION' },
      { datasourceId: S1_MONTHLY_MOSAIC_DH, layerId: 'ENHANCED-VISUALIZATION' },
      { datasourceId: S1_MONTHLY_MOSAIC_IW, layerId: 'ENHANCED' },
    ],
    description: () =>
      t`# Enhanced visualization\n\nThis script combines the gamma0 of the VV and VH polarizations into a false color visualization. It displays water areas in blue (partially black) and land in different shades of yellow/green. Urban areas are displayed in a light green-yellow (towards white), vegetated areas in mustard green and bare ground in a darker green.\n\nFor snowy and icy areas, the visualization can vary from light green-yellow over brighter green to dark brown or even black. In order not to confuse cryogenic features with non-cryogenic ones, some general information about the location is helpful in interpreting the image.`,
  },
  {
    match: [{ datasourceId: S1_CDAS_IW_VVVH, layerId: '2_ENHANCED-VISUALIZATION-2' }],
    description: () =>
      t`# SAR False Color Visualization\n\nThis script combines the gamma0 of the VV and VH polarizations of Sentinel-1 SAR data into a false color visualization. Water areas appear in blue (partially black) and land in different shades of yellow/green. Urban areas are displayed in light green-yellow (towards white), vegetated areas in mustard green, and bare ground in darker green. The visualization supports a wide range of monitoring applications, including ice and ship tracking, agriculture and deforestation monitoring, and emergency response scenarios such as flood and volcano observation.\n\nFor snowy and icy areas, the visualization can vary from light green-yellow over brighter green to dark brown or even black. Some general knowledge of the location is helpful to avoid confusing cryogenic features with other land cover types.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-1/sar_false_color_visualization/).`,
  },
  {
    match: [{ datasourceId: S1_CDAS_IW_VVVH, layerId: '3_URBAN-AREAS' }],
    description: () =>
      t`# Urban Areas\n\nThis script uses Sentinel-1 SAR VH and VV polarisations to highlight urban areas and buildings. Structures appear in different colours depending on their backscatter characteristics: purple indicates high VH reflectance, green indicates high VV reflectance, and white indicates high reflectance in both. The red channel is restricted to pixels where VH exceeds 0.5, helping separate buildings from bare soil. The script is useful for monitoring urban expansion, assessing building density, and identifying structures in flood-prone areas. Note that in mountainous terrain, steep slopes and snow can produce similar signals, making it difficult to separate urban areas from other features.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-1/urban_areas/).`,
  },
  {
    match: [{ datasourceId: S1_CDAS_IW_VVVH, layerId: '4_DEFORESTATION' }],
    description: () =>
      t`# SAR Deforestation Detection\n\nThis script processes Sentinel-1 VV and VH polarisation bands to detect deforestation and forest degradation. It converts the backscatter values into polar form to derive vector length and angle, which discriminate between water, forest, and bare soil. Water and bare soil appear black, forested areas are rendered in green gradients, and degraded or cleared areas appear in red — with stronger colours indicating higher classification confidence. The script is useful for monitoring forest loss and land-use change over time.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-1/sar_deforestation_detection/).`,
  },
  {
    match: [{ datasourceId: S1_CDAS_IW_VVVH, layerId: '5_WATER-SURFACE-ROUGHNESS-VISUALIZATION' }],
    description: () =>
      t`# Water Surface Roughness\n\nThis script visualizes water surface roughness using Sentinel-1 SAR data. SAR backscatter is highly sensitive to the roughness of the water surface: calm water reflects radar energy away from the sensor and appears dark, while rough or wind-driven water scatters energy back and appears brighter. Variations in surface roughness reveal oceanographic and maritime features such as wind patterns, sea currents, internal waves, and ship wakes. Oil spills dampen surface waves and appear as dark patches against the surrounding rougher water. The visualization supports maritime monitoring applications including ship tracking, oil pollution detection, and observation of ocean circulation.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-1/water_surface_roughness_visualization/).`,
  },
  {
    match: [
      { datasourceId: S1_CDAS_EW_HHHV, layerId: '8_RGB-RATIO' },
      { datasourceId: S1_CDAS_EW_VVVH, layerId: '8_RGB-RATIO' },
      { datasourceId: S1_CDAS_SM_HHHV, layerId: '8_RGB-RATIO' },
      { datasourceId: S1_CDAS_SM_VVVH, layerId: '8_RGB-RATIO' },
      { datasourceId: S1_CDAS_IW_VVVH, layerId: '8_RGB-RATIO' },
      { datasourceId: S1_CDAS_IW_HHHV, layerId: '8_RGB-RATIO' },
      { datasourceId: S1_MONTHLY_MOSAIC_DH, layerId: '0-RGB-RATIO' },
      { datasourceId: S1_MONTHLY_MOSAIC_IW, layerId: '0-RGB-RATIO' },
    ],
    description: () =>
      t`# RGB ratio\n\nThis script combines the gamma0 of the VV and VH polarizations into a false color visualization. It uses the VV polarization in the red channel, the VH polarization in the green channel, and a ratio of VH/VV in the blue channel. It shows water areas in dark red (black), urban areas in yellow, vegetated areas in turquoise, and bare ground in dark purple.\n\nFor snowy and icy areas, the visualization can vary from light yellow to blue to red. In order not to confuse cryogenic features with non-cryogenic ones, some general information about the location is helpful in interpreting the image.`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_EW_HHHV, layerId: '9_SAR-URBAN' },
      { datasourceId: S1_CDAS_EW_VVVH, layerId: '9_SAR-URBAN' },
      { datasourceId: S1_CDAS_SM_HHHV, layerId: '9_SAR-URBAN' },
      { datasourceId: S1_CDAS_SM_VVVH, layerId: '9_SAR-URBAN' },
      { datasourceId: S1_CDAS_IW_VVVH, layerId: '9_SAR-URBAN' },
      { datasourceId: S1_CDAS_IW_HHHV, layerId: '9_SAR-URBAN' },
      { datasourceId: S1_MONTHLY_MOSAIC_DH, layerId: '1-SAR-URBAN' },
      { datasourceId: S1_MONTHLY_MOSAIC_IW, layerId: '1-SAR-URBAN' },
    ],
    description: () =>
      t`# SAR Urban\n\nThe script is useful for locating urban areas and individual buildings. It uses the gamma0 of the VH polarization and the VV polarizations to highlight different buildings and topology orientations with purple and green colors. It can be used to track urban expansion, estimate building type, or locate buildings in risk areas (e.g., flooding).\n\nFor snowy and icy areas, the visualization can vary from white to purple to dark blue or even black. In order not to confuse cryogenic features with non-cryogenic ones, some general information about the location is helpful to interpret the image. \n\n More info [here](https://custom-scripts.sentinel-hub.com/sentinel-1/urban_areas/).`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_EW_HHHV, layerId: 'EW-DH-HH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_HH, layerId: 'EW-SH-HH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_HH, layerId: 'SM-SH-HH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_HHHV, layerId: 'SM-DH-HH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_HHHV, layerId: 'IW-DH-HH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_HH, layerId: 'IW-SH-HH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_DH, layerId: 'HH-DECIBEL-GAMMA0' },
    ],
    description: () =>
      t`# HH - decibel gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the HH polarization. The HH polarization is less sensitive to surface roughness compared to the VV polarization and is therefore used for detecting objects and hard targets such as ships. It provides good contrast between water and land surfaces. Compared to the linear gamma0 visualization, the decibel gamma0 visualization includes a logarithmic scaling of the data.`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_EW_HHHV, layerId: 'EW-DH-HH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_HH, layerId: 'EW-SH-HH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_HH, layerId: 'SM-SH-HH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_HHHV, layerId: 'SM-DH-HH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_HHHV, layerId: 'IW-DH-HH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_HH, layerId: 'IW-SH-HH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_DH, layerId: 'HH-LINEAR-GAMMA0' },
    ],
    description: () =>
      t`# HH - linear gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the HH polarization. The HH polarization is less sensitive to surface roughness compared to the VV polarization and is therefore used for detecting objects and hard targets such as ships.`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_EW_HHHV, layerId: 'EW-DH-HV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_HHHV, layerId: 'SM-DH-HV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_HHHV, layerId: 'IW-DH-HV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_DH, layerId: 'HV-DECIBEL-GAMMA0' },
    ],
    description: () =>
      t`# HV - decibel gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the HV polarization. The values for the cross polarization (HV) are generally lower (darker visualization) than for the co-polarization (HH, VV). The HV polarization has higher values for surfaces characterized by volume scattering, e.g., branches, dry coil bodies, or canopies (lighter color in the visualization) and lower for surfaces with little to no scattering (darker color in the visualization). Compared to the linear gamma0 visualization, the decibel gamma0 visualization includes a logarithmic scaling of the data.`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_EW_HHHV, layerId: 'EW-DH-HV-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_HHHV, layerId: 'SM-DH-HV-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_HHHV, layerId: 'IW-DH-HV-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_DH, layerId: 'HV-LINEAR-GAMMA0' },
    ],
    description: () =>
      t`# HV - linear gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the HV polarization. The values for the cross polarization (HV) are generally lower (darker visualization) than for the co-polarization (HH, VV). The HV polarization has higher values for surfaces characterized by volume scattering, e.g., branches, dry coil bodies, or canopies (lighter color in the visualization) and lower for surfaces with little to no scattering (darker color in the visualization).`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_IW_VVVH, layerId: 'IW-DV-VH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_VVVH, layerId: 'SM-DV-VH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_VVVH, layerId: 'EW-DV-VH-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_IW, layerId: 'VH-DECIBEL-GAMMA0' },
    ],
    description: () =>
      t`# VH - decibel gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the VH polarization. The values for the cross polarization (VH) are generally lower (darker visualization) than for the co-polarization (HH, VV). The VH polarization has higher values for surfaces characterized by volume scattering, e.g., branches, dry coil bodies, or canopies (lighter color in the visualization) and lower for surfaces with little to no scattering (darker color in the visualization). Compared to the linear gamma0 visualization, the decibel gamma0 visualization includes a logarithmic scaling of the data.`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_IW_VVVH, layerId: 'IW-DV-VH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_VVVH, layerId: 'SM-DV-VH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_VVVH, layerId: 'EW-DV-VH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_IW, layerId: 'VH-LINEAR-GAMMA0' },
    ],
    description: () =>
      t`# VH - linear gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the VH polarization. The values for the cross polarization (VH) are generally lower (darker visualization) than for the co-polarization (HH, VV).  The VH polarization has higher values for surfaces characterized by volume scattering, e.g., branches, dry coil bodies, or canopies (lighter color in the visualization) and lower for surfaces with little to no scattering (darker color in the visualization).`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_SM_VV, layerId: 'SM-DV-VH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_VV, layerId: 'IW-DV-VV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_VVVH, layerId: 'IW-DV-VV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_VVVH, layerId: 'SM-DV-VV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_VV, layerId: 'EW-DV-VV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_VVVH, layerId: 'EW-DV-VV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_IW, layerId: 'VV-DECIBEL-GAMMA0' },
    ],
    description: () =>
      t`# VV - decibel gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the VV polarization. Compared to the HH polarization, the VV polarization is more sensitive to surface roughness and is therefore often used in the detection of oil contamination or wake detection. Compared to the linear gamma0 visualization, the decibel gamma0 visualization includes a logarithmic scaling of the data.`,
  },

  {
    match: [
      { datasourceId: S1_CDAS_SM_VV, layerId: 'SM-DV-VV-DECIBEL-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_VV, layerId: 'IW-DV-VH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_IW_VVVH, layerId: 'IW-DV-VV-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_SM_VVVH, layerId: 'SM-DV-VV-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_VV, layerId: 'EW-DV-VH-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_CDAS_EW_VVVH, layerId: 'EW-DV-VV-LINEAR-GAMMA0-ORTHORECTIFIED' },
      { datasourceId: S1_MONTHLY_MOSAIC_IW, layerId: 'VV-LINEAR-GAMMA0' },
    ],
    description: () =>
      t`# VV - linear gamma0\n\nThis script displays a grayscale visualization of the gamma0 of the VV polarization. Compared to the HH polarization, the VV polarization is more sensitive to surface roughness and is therefore often used in the detection of oil contamination or wake detection.`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '3_WATER_TSM_NN' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '0' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '3' },
      ],
    },
    description: () =>
      t`# Total suspended matter concentration\n\nSatellite-derived total suspended matter (TSM) is a measure of the concentration of particulate material in surface water such as mud, silt and other fine-grainded sedimentss, including organic and inorganic fractions. The TSM product is calculated based on the MERIS 1999 Baseline Atmospheric Correction and the OCI neural net TSM algorithm by [Hieronymi et al. 2017](https://www.frontiersin.org/journals/marine-science/articles/10.3389/fmars.2017.00140/full). The product has variable accuracy and schould be considert experimental.\n\nMore info [here.](https://documentation.dataspace.copernicus.eu/Data/SentinelMissions/Sentinel3.html#sentinel-3-olci-level-2)`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '7_WATER_T865' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '0' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '1' },
      ],
    },
    description: () =>
      t`# Aerosol optical thickness\n\nAerosol optical thickness (AOT) is a measure of the extent to which aerosols in the atmosphere prevent the transmission of light through absorption and scattering. Optical thickness, also knwon as optical depth depends on the physical nature, the shape and the concentration of particles. AOT is often used in climatology and atmospheric research to assess the effects of aerosols on weather, climate, and air quality.\n\nMore info [here.](https://user.eumetsat.int/resources/user-guides/sentinel-3-ocean-colour-level-2-data-guide#ID-Data)`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '4_WATER_PAR' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '1200' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '1600' },
      ],
    },
    description: () =>
      t`# Photosynthetically active radiation\n\nThe Photosynthetically Active Radiation (PAR) visualization displays the instantaneous PAR at the water surface. It was adopted from FERIS and developed based on an algorithm by [Aiken and Moore (1997)](https://earth.esa.int/eogateway/documents/20142/37627/MERIS_ATBD_2.18_v4.0+-+1997+-+PAR.pdf/07a8cd-YOUR-INSTANCEID-HERE). The PAR is a measure of the energy flux from the sun in the wavelenght range of 400–700 nm. It is often used to convert measured chlorophyll concentration into an estimate of ocen productivity and from this an estimate of the carbon sequestration. As such, it plays an important role in modelling of the carbon-cycle.\n\nMore info [here](https://user.eumetsat.int/resources/user-guides/sentinel-3-ocean-colour-level-2-data-guide#ID-Data).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '5_WATER_KD490_M07' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '-1.2' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '1.0' },
      ],
    },
    description: () =>
      t`# Diffuse attenuation coefficient\n\nThe diffuse attenuation coefficient at 490 nm is a measure of how the intensity of light decreases as it passes through a column of water. It quantifies the rate at which light is absorbed and scattered by water and its constituents, such as phytoplankton, dissolved organic matter and suspended particles. This coefficient is crucial for understanding underwater light environments and is widely used in marine biology, oceanography and environmental science. It's calculated as described in [Morel et al. (2007)](https://www.sciencedirect.com/science/article/abs/pii/S0034425707001307).\n\nMore info [here](https://user.eumetsat.int/resources/user-guides/sentinel-3-ocean-colour-level-2-data-guide#ID-Data).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '1_WATER_IWV_W' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '1' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '70' },
      ],
    },
    description: () =>
      t`# Integrated water vapour column\n\nThe integrated water vapour column displays the water vapour integrated over an atmosphere column. It is displayed in kg/m2 and calculated on the basis of band 18 (885 nm) and band 19 (900 nm). The product shows an overestimation in the transition zones between glint and off-glint and has a systematic overestimation of about 20%.\n\nMore info [here](https://sentiwiki.copernicus.eu/web/olci-products#OLCIProducts-IntegratedWaterVapourColumnoverLandS3-OLCI-Products-L2-Land-IWV).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '2_WATER_CHL_OC4ME' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '0' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '2' },
      ],
    },
    description: () =>
      t`# Algal pigment concentration (open waters)\n\nOcean Colour for MERIS (OC4Me) developed by [Morel et al. (2007)](https://www.sciencedirect.com/science/article/abs/pii/S0034425707001307) and CI developed by [Hu et al. (2012)](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2011JC007395).\n\nMore info [here](https://user.eumetsat.int/resources/user-guides/sentinel-3-ocean-colour-level-2-data-guide#ID-Data).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '8_WATER_CHL_NN' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '0' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '2' },
      ],
    },
    description: () =>
      t`# Algal pigment concentration (complex waters)\n\nOcean Colour for MERIS (OC4Me) developed by [Morel et al. (2007)](https://www.sciencedirect.com/science/article/abs/pii/S0034425707001307) and CI developed by [Hu et al. (2012)](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2011JC007395).\n\nMore info [here](https://user.eumetsat.int/resources/user-guides/sentinel-3-ocean-colour-level-2-data-guide#ID-Data).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '9_WATER_ADG443_NN' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '-1.3' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '1.3' },
      ],
    },
    description: () =>
      t`# CDM absorption coefficient\n\nThe Coloured Detrital and Dissolved Material (CDM) absorption coefficient at 443 nm indicates the fraction of incident light that is absorbed by both detrital particles and colored dissolved organic matter (CDOM). Dissolved organic matter is an important component of the oceanic carbon cycle. It is also used as an indicator for assessing the impact of terrigenous inputs in coastal waters.\n\nMore info [here](https://data.jrc.ec.europa.eu/dataset/b2c93f-YOUR-INSTANCEID-HERE).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_WATER, layerId: '6_WATER_A865' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 1,
      gradients: [
        { position: '0.0000', color: 'rgb(147, 0, 108)', label: '0' },
        { position: '0.0471', color: 'rgb(111, 0, 144)' },
        { position: '0.0980', color: 'rgb(72, 0, 183)' },
        { position: '0.1490', color: 'rgb(33, 0, 222)' },
        { position: '0.2000', color: 'rgb(0, 10, 255)' },
        { position: '0.2471', color: 'rgb(0, 74, 255)' },
        { position: '0.2980', color: 'rgb(0, 144, 255)' },
        { position: '0.3490', color: 'rgb(0, 213, 255)' },
        { position: '0.4000', color: 'rgb(0, 255, 215)' },
        { position: '0.4471', color: 'rgb(0, 255, 119)' },
        { position: '0.4980', color: 'rgb(0, 255, 15)' },
        { position: '0.5490', color: 'rgb(96, 255, 0)' },
        { position: '0.6000', color: 'rgb(200, 255, 0)' },
        { position: '0.6471', color: 'rgb(255, 235, 0)' },
        { position: '0.6980', color: 'rgb(255, 183, 0)' },
        { position: '0.7490', color: 'rgb(255, 131, 0)' },
        { position: '0.8000', color: 'rgb(255, 79, 0)' },
        { position: '0.8471', color: 'rgb(255, 31, 0)' },
        { position: '0.8980', color: 'rgb(230, 0, 0)' },
        { position: '0.9490', color: 'rgb(165, 0, 0)' },
        { position: '1.0000', color: 'rgb(105, 0, 0)', label: '2' },
      ],
    },
    description: () =>
      t`# Aerosol Angstrom exponent\n\nThe Aerosol Angstrom exponent is a parameter that describes how the optical thickness of aerosols in the atmosphere varies with wavelength. It provides information about the size distribution of aerosol particles, with higher values indicating smaller particles and lower values indicating larger particles. This exponent is often used in atmospheric research and climatology to analyse the properties of aerosols and their effects on climate and air quality.\n\nMore info [here.](https://user.eumetsat.int/resources/user-guides/sentinel-3-ocean-colour-level-2-data-guide#ID-Data)`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_LAND, layerId: '5_LAND_RC865' }],
    legend: GRAYSCALE_0_1_LEGEND,
    description: () =>
      t`# Rectified reflectance 779\n\nThe rectified reflectance product is a by-product of the GIFAPAR product. It shows a virtual reflectance that is largely free of atmospheric and angular effects and is a good approcimation of the top of the canopy reflectances. The rectified reflectance 779 is based on the NIR band (band 17) with a wavelength of 779 nm.\n\nMore info [here](https://sentiwiki.copernicus.eu/web/olci-products#OLCIProducts-RectifiedReflectanceS3-OLCI-Products-L2-Land-RC).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_LAND, layerId: '4_LAND_RC681' }],
    legend: GRAYSCALE_0_1_LEGEND,
    description: () =>
      t`# Rectified reflectance 681\n\nThe rectified reflectance product is a by-product of the GIFAPAR product. It shows a virtual reflectance that is largely free of atmospheric and angular effects and is a good approcimation of the top of the canopy reflectances. The rectified reflectance 681 is based on the red band (band 10) with a wavelength of 681 nm.\n\nMore info [here](https://sentiwiki.copernicus.eu/web/olci-products#OLCIProducts-RectifiedReflectanceS3-OLCI-Products-L2-Land-RC).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_LAND, layerId: '1_LAND_GIFAPAR' }],
    legend: GRAYSCALE_0_1_LEGEND,
    description: () =>
      t`# Green Instantaneous Fraction of Absorbed Photosynthetically Available Radiation (GIFAPAR)\n\nThe Green Instantaneous Fraction of Absorbed Photosynthetically Available Radiation (GIFAPAR) is a bio-geophysical product used to study the photosynthetic process of plants and is often used in diagnostic and predictive models computing primary productivity of the vegetation canopies. In addition, this parameter is also an input for the estimation of assimilation of CO2 in vegetation. GIFAPAR ranges from 0–1.\n\nMore info [here](https://sentiwiki.copernicus.eu/web/olci-products#OLCIProducts-GreenInstantaneousFractionofAbsorbedPhotosyntheticallyActiveRadiation(GI-FAPAR)S3-OLCI-Products-L2-Land-GI-FAPAR).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_LAND, layerId: '2_LAND_IWV_L' }],
    legend: GRAYSCALE_0_1_LEGEND,
    description: () =>
      t`# Integrated water vapour column\n\nThe integrated water vapour column displays the water vapour integrated over an atmosphere column. It is displayed in kg/m2 and calculated on the basis of band 18 (885 nm) and band 19 (900 nm). The product provides stable and high quality results, but shows a systematic overestimation of about 9%–13% copared to ground base reference.\n\nMore info [here](https://sentiwiki.copernicus.eu/web/olci-products#OLCIProducts-IntegratedWaterVapourColumnoverLandS3-OLCI-Products-L2-Land-IWV).`,
  },
  {
    match: [{ datasourceId: S3OLCIL2_LAND, layerId: '3_LAND_OTCI' }],
    legend: {
      type: 'continuous',
      minPosition: 0,
      maxPosition: 4,
      gradients: [
        { position: 0, color: '#00007d', label: '0' },
        { position: 0.8, color: '#004ccc', label: '0.8' },
        { position: 1.44, color: '#ff3333', label: '1.44' },
        { position: 2, color: '#ffe500', label: '2' },
        { position: 3.2, color: '#00cc19', label: '3.2' },
        { position: 3.6, color: '#00cc19', label: '3.6' },
        { position: 4, color: '#ffffff', label: ' 4' },
      ],
    },
    description: () =>
      t`# Terrestrial Chlorophyll Index (OTCI)\n\n\n\nThe Terrestrial Chlorophyll Index (OTCI) is estimated based on the chlorophyll content in terrestrial vegetation and can be used to monitor vegetation condition and health. Low OTCI values usually signify water, sand or snow. Extremely high values, displayed with white, usually suggest the absence of chlorophyll as well. They generally represent either bare ground, rock or clouds. The chlorophyll values in between range from red (low chlorophyll values) to dark green (high chlorophyll values) can be used to determine vegetation health.\n\n\n\nMore info [here.](https://custom-scripts.sentinel-hub.com/sentinel-3/otci/)`,
  },
  {
    match: [{ datasourceId: S3SLSTRL2_CDAS, layerId: 'LST' }],
    description: () =>
      t`# Land Surface Temperature (LST)\n\nThe Land Surface Temperature (LST) product provides the temperature of the Earth's surface as retrieved from the SLSTR thermal infrared channels. LST is a key parameter in the physics of land surface, controlling the partitioning of energy between the atmosphere and the land surface. It is used in climate change monitoring, drought monitoring, and urban heat island studies.\n\nMore info [here](https://sentiwiki.copernicus.eu/web/slstr-products#S3-SLSTR-Products-L2-LST-Products).`,
  },
  {
    match: [{ datasourceId: S3SLSTRL2_CDAS, layerId: 'NDVI' }],
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe Normalized Difference Vegetation Index (NDVI) is a dimensionless index that describes the difference between visible and near-infrared reflectance of vegetation cover. It can be used to estimate the density of vegetation cover and monitor vegetation health.\n\nMore info [here](https://github.com/eu-cdse/sentinel-hub-custom-scripts/tree/main/sentinel-3/slstrl2/ndvi/).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL, layerId: 'NDVI' }],
    description: () =>
      t`The Normalized Difference Vegetation Index is a spectral index indicating the greenness of the vegetation.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL, layerId: 'NOBS' }],
    description: () =>
      t`Number of clear-sky surface reflectance used for the inversion of the bidirectional reflectance distribution function.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL, layerId: 'UNC' }],
    description: () =>
      t`Uncertainty of the NDVI is calculated by propagating the uncertainties associated to the model parameters resulting from the inversion of the bidirectional reflectance distribution function.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_DAILY, layerId: 'day_of_burn' }],
    description: () => t`The Burn Scar layer indicates detected burn scars for a given day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_MONTHLY, layerId: 'day_of_burn' }],
    description: () => t`The Burn Scar layer indicates detected burn scars for a given month.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_DAILY_V4, layerId: 'BF' }],
    description: () => t`Fraction of pixel surface affected by fire at the day of the burn detection.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4, layerId: 'BF' }],
    description: () => t`Fraction of pixel surface affected by fire at the month of the burn detection.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_DAILY_V4, layerId: 'CP' }],
    description: () => t`Probability that the burn detection corresponds to an actual burn.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4, layerId: 'CP' }],
    description: () => t`Probability that the burn detection corresponds to an actual burn.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_DAILY_V4, layerId: 'DOB' }],
    description: () => t`Day of burn in year (1-366), no burn (0) or flag (<0).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4, layerId: 'DOB' }],
    description: () => t`Day of burn in year (1-366), no burn (0) or flag (<0).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_DAILY_V4, layerId: 'LFP' }],
    description: () => t`Probability that the fractional burned area is above 0.1.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4, layerId: 'LFP' }],
    description: () => t`Probability that the fractional burned area is above 0.1˝.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_DMP_1KM_10DAILY, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT0, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT1, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT2, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT6, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_300M_10DAILY_RT0, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_300M_10DAILY_RT1, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_300M_10DAILY_RT2, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_300M_10DAILY_RT5, layerId: 'DMP' },
      { datasourceId: COPERNICUS_CLMS_DMP_300M_10DAILY_RT6, layerId: 'DMP' },
    ],
    description: () =>
      t`DMP, or Dry Matter Productivity, represents the overall growth rate or dry biomass increase of the vegetation, expressed in kilograms of dry matter per hectare per day (kgDM/ha/day). DMP is directly related to NPP (Net Primary Productivity, in gC/m²/day), but its units are customized for agro-statistical purposes. `,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FAPAR_1KM_10DAILY, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT0, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT1, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT2, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT6, layerId: 'FAPAR' },
    ],
    description: () =>
      t`FAPAR corresponds to the fraction of photosynthetically active radiation absorbed by the green elements of the canopy. The FAPAR value results directly from the radiative transfer model in the canopy which is computed instantaneously. It depends on canopy structure, vegetation element optical properties and illumination conditions. FAPAR is very useful as input to a number of primary productivity models based on simple efficiency considerations.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT0, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT1, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT2, layerId: 'FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT6, layerId: 'FAPAR' },
    ],
    description: () =>
      t`FAPAR corresponds to the fraction of photosynthetically active radiation absorbed by the green elements of the canopy. The FAPAR value results directly from the radiative transfer model in the canopy which is computed instantaneously. It depends on canopy structure, vegetation element optical properties and illumination conditions. FAPAR is very useful as input to a number of primary productivity models based on simple efficiency considerations.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FCOVER_1KM_10DAILY, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT0, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT1, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT2, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT6, layerId: 'FCOVER' },
    ],
    description: () =>
      t`FCover is defined as the fraction of ground surface covered by green vegetation as seen from the nadir direction. It is used to separate vegetation and soil in energy balance processes, including temperature and evapotranspiration. It is computed from the leaf area index and other canopy structural variables and does not depend on variables such as the geometry of illumination as compared to FAPAR. For this reason, it is a very good candidate for the replacement of classical vegetation indices for the monitoring of green vegetation. Because of the linear relationship with radiometric signal, FCover will be only marginally scale dependent. Note that similarly to LAI and FAPAR, only the green elements will be considered, either belonging both to the overstory and understory.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FCOVER_300M_10DAILY, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT0, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT1, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT2, layerId: 'FCOVER' },
      { datasourceId: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT6, layerId: 'FCOVER' },
    ],
    description: () =>
      t`FCover is defined as the fraction of ground surface covered by green vegetation as seen from the nadir direction. It is used to separate vegetation and soil in energy balance processes, including temperature and evapotranspiration. It is computed from the leaf area index and other canopy structural variables and does not depend on variables such as the geometry of illumination as compared to FAPAR. For this reason, it is a very good candidate for the replacement of classical vegetation indices for the monitoring of green vegetation. Because of the linear relationship with radiometric signal, FCover will be only marginally scale dependent. Note that similarly to LAI and FAPAR, only the green elements will be considered, either belonging both to the overstory and understory.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_GPP_300M_10DAILY_RT0, layerId: 'GPP' },
      { datasourceId: COPERNICUS_CLMS_GPP_300M_10DAILY_RT1, layerId: 'GPP' },
      { datasourceId: COPERNICUS_CLMS_GPP_300M_10DAILY_RT2, layerId: 'GPP' },
      { datasourceId: COPERNICUS_CLMS_GPP_300M_10DAILY_RT6, layerId: 'GPP' },
    ],
    description: () =>
      t`Gross Primary Production (GPP) expresses a component of Primary Production of ecosystems related to the creation of new organic matter by vegetation. GPP is the total amount of dry matter (carbon) "fixed" by land plants per unit time through photosynthesis (atmospheric CO2 into organic compounds). A substantial fraction of GPP supports plant autotrophic respiration (Ra). GPP is typically expressed as gram of carbon per square meter per day (gC/m2 /day).`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LAI_300M_10DAILY, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_300M_10DAILY_RT0, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_300M_10DAILY_RT1, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_300M_10DAILY_RT2, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_300M_10DAILY_RT6, layerId: 'LAI' },
    ],
    description: () =>
      t`LAI is defined as half the developed area of photosynthetically active elements of the vegetation per unit horizontal ground area. It determines the size of the interface for exchange of energy (including radiation) and mass between the canopy and the atmosphere. This is an intrinsic canopy primary variable that should not depend on observation conditions. LAI is strongly non-linearly related to reflectance. Therefore, its estimation from remote sensing observations is scale dependent.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LAI_1KM_10DAILY, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT0, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT1, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT2, layerId: 'LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT6, layerId: 'LAI' },
    ],
    description: () =>
      t`LAI is defined as half the developed area of photosynthetically active elements of the vegetation per unit horizontal ground area. It determines the size of the interface for exchange of energy (including radiation) and mass between the canopy and the atmosphere. This is an intrinsic canopy primary variable that should not depend on observation conditions. LAI is strongly non-linearly related to reflectance.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_300M_10DAILY_RT0, layerId: 'NPP' }],
    description: () =>
      t`"NPP, or Net Primary Production, is an indicator of the rate at which plants produce net useful chemical energy expressed in mass of carbon per unit area per day (gC/m²/day)."`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_300M_10DAILY_RT1, layerId: 'NPP' }],
    description: () =>
      t`"NPP, or Net Primary Production, is an indicator of the rate at which plants produce net useful chemical energy expressed in mass of carbon per unit area per day (gC/m²/day)."`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_300M_10DAILY_RT2, layerId: 'NPP' }],
    description: () =>
      t`"NPP, or Net Primary Production, is an indicator of the rate at which plants produce net useful chemical energy expressed in mass of carbon per unit area per day (gC/m²/day)."`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_300M_10DAILY_RT6, layerId: 'NPP' }],
    description: () =>
      t`"NPP, or Net Primary Production, is an indicator of the rate at which plants produce net useful chemical energy expressed in mass of carbon per unit area per day (gC/m²/day)."`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI001' }],
    description: () =>
      t`SWI computed with a characteristic time length of 1 day. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI005' }],
    description: () =>
      t`SWI computed with a characteristic time length of 5 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI010' }],
    description: () =>
      t`SWI computed with a characteristic time length of 10 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI015' }],
    description: () =>
      t`SWI computed with a characteristic time length of 15 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI020' }],
    description: () =>
      t`SWI computed with a characteristic time length of 20 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI040' }],
    description: () =>
      t`SWI computed with a characteristic time length of 40 days.The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI060' }],
    description: () =>
      t`SWI computed with a characteristic time length of 60 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY, layerId: 'SWI100' }],
    description: () =>
      t`SWI computed with a characteristic time length of 100 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'Z_SSF' }],
    description: () =>
      t`Surface soil moisture (SSM) retrieval from scatterometer data has certain limitations: it cannot be retrieved when the surface is frozen or covered by snow, dense vegetation, or water. Whereas dense vegetation and water are almost static factors, the freeze/thaw cycle is dynamic. The frozen state of the surface is recorded within the surface state flag (SSF). `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI001' }],
    description: () =>
      t`SWI computed with a characteristic time length of 1 day. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI005' }],
    description: () =>
      t`SWI computed with a characteristic time length of 5 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI010' }],
    description: () =>
      t`SWI computed with a characteristic time length of 10 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI015' }],
    description: () =>
      t`SWI computed with a characteristic time length of 15 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI020' }],
    description: () =>
      t`SWI computed with a characteristic time length of 20 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI040' }],
    description: () =>
      t`SWI computed with a characteristic time length of 40 days.The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI060' }],
    description: () =>
      t`SWI computed with a characteristic time length of 60 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY, layerId: 'SWI100' }],
    description: () =>
      t`SWI computed with a characteristic time length of 100 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'Z_SSF' }],
    description: () =>
      t`Surface soil moisture (SSM) retrieval from scatterometer data has certain limitations: it cannot be retrieved when the surface is frozen or covered by snow, dense vegetation, or water. Whereas dense vegetation and water are almost static factors, the freeze/thaw cycle is dynamic. The frozen state of the surface is recorded within the surface state flag (SSF). `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI002' }],
    description: () =>
      t`SWI computed with a characteristic time length of 2 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI005' }],
    description: () =>
      t`SWI computed with a characteristic time length of 5 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI010' }],
    description: () =>
      t`SWI computed with a characteristic time length of 10 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI015' }],
    description: () =>
      t`SWI computed with a characteristic time length of 15 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI020' }],
    description: () =>
      t`SWI computed with a characteristic time length of 20 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI040' }],
    description: () =>
      t`SWI computed with a characteristic time length of 40 days.The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI060' }],
    description: () =>
      t`SWI computed with a characteristic time length of 60 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY, layerId: 'SWI100' }],
    description: () =>
      t`SWI computed with a characteristic time length of 100 days.  The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the EUMETSAT ASCAT-25km SSM product in orbit format as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien.`,
  },
  {
    match: [{ datasourceId: CDSE_CCM_MR_THERMAL_LST_COLLECTION, layerId: 'LST' }],
    description: () =>
      t`Land Surface Temperature (LST) is the thermodynamic temperature of Earth’s surface. LST is a key variable controlling energy, and water fluxes over the land surface and atmosphere interface. In view of increasing extreme temperature events and a growing population exposed to these events, LST is increasingly relevant to sustainably manage food and water systems and urban living conditions.`,
  },
  {
    match: [
      { datasourceId: CDSE_CCM_VHR_IMAGE_2018_COLLECTION, layerId: '1_TRUE_COLOR' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_2021_COLLECTION, layerId: '1_TRUE_COLOR' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_2024_COLLECTION, layerId: '1_TRUE_COLOR' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION, layerId: '1_TRUE_COLOR' },
    ],
    description: () =>
      t`# True color optimized\n\nThis optimized True color script uses the visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a product with natural colours that represents the Earth as humans would naturally see it. The visualisation uses highlight compression and improves the contrast and color vividness through minor contrast and saturation enhancement.`,
  },
  {
    match: [
      { datasourceId: CDSE_CCM_VHR_IMAGE_2018_COLLECTION, layerId: '2_FALSE_COLOR' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_2021_COLLECTION, layerId: '2_FALSE_COLOR' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_2024_COLLECTION, layerId: '2_FALSE-COLOR' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION, layerId: '2_FALSE-COLOR' },
    ],
    description: () =>
      t`# False color composite\n\nA false color composite uses at least one non-visible wavelength to image Earth. The false color composite using near infrared, red and green bands is very popular (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). The false colour composite is most commonly used to assess plant density and health, since plants reflect near infrared and green light, while they absorb red. Cities and exposed ground are grey or tan, and water appears blue or black.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/false_color_infrared/).`,
  },
  {
    match: [
      { datasourceId: CDSE_CCM_VHR_IMAGE_2018_COLLECTION, layerId: '3_NDVI' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_2021_COLLECTION, layerId: '3_NDVI' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_2024_COLLECTION, layerId: '3_NDVI' },
      { datasourceId: CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION, layerId: '3_NDVI' },
    ],
    legend: NDVI_LEGEND,
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1).\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel-2/ndvi/).`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_V1, layerId: 'TCI' },
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_V2, layerId: 'TCI' },
    ],
    description: () =>
      t`TCI, long used as a suitable indicator of vegetation health, characterises how hot any given land pixel is with respect to its maximum temperature range. Since over vegetated surfaces, temperature is strongly controlled by energy fluxes (sensible and latent heat), the TCI indirectly characterizes the moisture availability through the near-surface radiation and aerodynamic conditions.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_1KM_STATS_V3, layerId: 'NDVI_MAX_LTS' }],
    description: () =>
      t`Maximum value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_1KM_STATS_V3, layerId: 'NDVI_MEAN_LTS' }],
    description: () =>
      t`Mean value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_1KM_STATS_V3, layerId: 'NDVI_MEDIAN_LTS' }],
    description: () =>
      t`Median value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_1KM_STATS_V3, layerId: 'NDVI_MIN_LTS' }],
    description: () =>
      t`Minimum value of the Normalized Difference Vegetation Index calculated over the 21-years period 1999-2019.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V1, layerId: 'NDVI' }],
    description: () =>
      t`NDVI, or Normalized Difference Vegetation Index, is a dimensionless index that is indicative for vegetation density and is calculated by comparing the visible and near-infrared sunlight reflected by the surface (reflectance). The Global Land NDVI Collection 300m product is a 10-day synthesis product derived from Top of Canopy PROBA-V 300m data.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V2, layerId: 'NDVI' }],
    description: () =>
      t`The Normalized Difference Vegetation Index is a spectral index indicating the greenness of the vegetation.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V2, layerId: 'NDVI-UNCERTAINTY' }],
    description: () =>
      t`Uncertainty of the NDVI is calculated by propagating the uncertainties associated to the model parameters resulting from the inversion of the bidirectional reflectance distribution function.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V2, layerId: 'NOBS' }],
    description: () =>
      t`Number of clear-sky surface reflectance used for the inversion of the bidirectional reflectance distribution function.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SSM_1KM_DAILY_V1, layerId: 'SSM' }],
    description: () =>
      t`SSM (Surface Soil Moisture) describes soil moisture of the soil’s topmost 5cm on a 1km (1°/112) spatial sampling. It is derived from microwave radar data observed by the Sentinel-1 SAR satellite sensors.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'Q_EOSD_S1' }],
    description: () =>
      t`Season 1: provides the day of the year when the vegetation growing season ends in the time profile of the Plant Phenology Index. The end-of-season occurs, by definition, when the Plant Phenology Index value reaches 15% of the season amplitude during the green-down period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'R_EOSD_S2' }],
    description: () =>
      t`Season 2: provides the day of the year when the vegetation growing season ends in the time profile of the Plant Phenology Index. The end-of-season occurs, by definition, when the Plant Phenology Index value reaches 15% of the season amplitude during the green-down period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'Y_EOSV_S1' }],
    description: () =>
      t`Season 1: provides the value of the Plant Phenology Index at the end of the vegetation growing season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'ZA_EOSV_S2' }],
    description: () =>
      t`Season 2: provides the value of the Plant Phenology Index at the end of the vegetation growing season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'G_AMPL_S1' }],
    description: () =>
      t`Season 1: provides the difference between the maximum and minimum Plant Phenology Index values reached during the season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'H_AMPL_S2' }],
    description: () =>
      t`Season 2: provides the difference between the maximum and minimum Plant Phenology Index values reached during the season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'E_LENGTH_S1' }],
    description: () =>
      t`Season 1: provides the number of days between the start and end dates of the vegetation growing season in the time profile of the Plant Phenology Index. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'F_LENGTH_S2' }],
    description: () =>
      t`Season 2: provides the number of days between the start and end dates of the vegetation growing season in the time profile of the Plant Phenology Index. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'O_MAXD_S1' }],
    description: () =>
      t`Season 1: provides the day of the year in the vegetation growing season when the maximum Plant Phenology Index value is reached. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'P_MAXD_S2' }],
    description: () =>
      t`Season 2: provides the day of the year in the vegetation growing season when the maximum Plant Phenology Index value is reached. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'U_MAXV_S1' }],
    description: () =>
      t`Season 1: provides the maximum (peak) value that the Plant Phenology Index reaches during the vegetation growing season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'V_MAXV_S2' }],
    description: () =>
      t`Season 2: provides the maximum (peak) value that the Plant Phenology Index reaches during the vegetation growing season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'W_MINV_S1' }],
    description: () =>
      t`Season 1: provides the average Plant Phenology Index value of the minima on left and right sides of each season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'X_MINV_S2' }],
    description: () =>
      t`Season 2: provides the average Plant Phenology Index value of the minima on left and right sides of each season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'C_SPROD_S1' }],
    description: () =>
      t`Season 1: the growing season integral that is computed as the time-integrated Plant Phenology Index values between the dates of the season start and end, minus their base level value. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'D_SPROD_S2' }],
    description: () =>
      t`Season 2: the growing season integral that is computed as the time-integrated Plant Phenology Index values between the dates of the season start and end, minus their base level value. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'K_RSLOPE_S1' }],
    description: () =>
      t`Season 1: provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season ends. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'L_RSLOPE_S2' }],
    description: () =>
      t`Season 2: provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season ends. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'I_LSLOPE_S1' }],
    description: () =>
      t`Season 1: provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season starts. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'J_LSLOPE_S2' }],
    description: () =>
      t`Season 2: provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season starts. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'M_SOSD_S1' }],
    description: () =>
      t`Season 1: marks the day of the year when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'N_SOSD_S2' }],
    description: () =>
      t`Season 2: marks the day of the year when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'S_SOSV_S1' }],
    description: () =>
      t`Season 1: provides the value of the Plant Phenology Index at the start of the vegetation growing season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'T_SOSV_S2' }],
    description: () =>
      t`Season 2: provides the value of the Plant Phenology Index at the start of the vegetation growing season. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'A_TPROD_S1' }],
    description: () =>
      t`Season 1: the growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the season start and end. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V1, layerId: 'B_TPROD_S2' }],
    description: () =>
      t`Season 2: the growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the season start and end. The data are available at 300 m spatial resolution with the temporal extent from 2023 to present.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'A_TPROD_S1' }],
    description: () =>
      t`Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the first growing season. Expressed in [m².day/m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'B_TPROD_S2' }],
    description: () =>
      t`Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the second growing season. Expressed in [m².day/m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'C_SPROD_S1' }],
    description: () =>
      t`Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the first growing season minus their base level value. Expressed in [m².day/m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'D_SPROD_S2' }],
    description: () =>
      t`Growing season integral computed as the time-integrated Plant Phenology Index values between the dates of the start and end of the second growing season minus their base level value. Expressed in [m².day/m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'E_LENGTH_S1' }],
    description: () => t`Number of days between the start and the end of the first growing season.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'F_LENGTH_S2' }],
    description: () => t`Number of days between the start and the end of the second growing season.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'G_AMPL_S1' }],
    description: () =>
      t`Difference between the Season Maximum value and the Season Minimum Value for the first growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'H_AMPL_S2' }],
    description: () =>
      t`Difference between the Season Maximum value and the Season Minimum Value for the second growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'I_LSLOPE_S1' }],
    description: () =>
      t`Value of the increasing rate of Plant Phenology Index during the first season vegetation green-up. Expressed in [m² / m² /day]`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'J_LSLOPE_S2' }],
    description: () =>
      t`Value of the increasing rate of Plant Phenology Index during the second season vegetation green-up. Expressed in [m² / m² /day].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'K_RSLOPE_S1' }],
    description: () =>
      t`Absolute value of the decreasing rate of Plant Phenology Index during the first season vegetation green-down. Expressed in [m² / m² /day].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'L_RSLOPE_S2' }],
    description: () =>
      t`Absolute value of the decreasing rate of Plant Phenology Index during the second season vegetation green-down. Expressed in [m² / m² /day].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'M_SOSD_S1' }],
    description: () =>
      t`Day of the year when the first vegetation growing season starts in the time profile of the Plant Phenology Index. A negative value of the SOSD indicates that the peak of growing season is in the current year and the start of the season is located in the previous year.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'N_SOSD_S2' }],
    description: () =>
      t`Day of the year when the second vegetation growing season starts in the time profile of the Plant Phenology Index. A negative value of the SOSD indicates that the peak of growing season is in the current year and the start of the season is located in the previous year.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'O_MAXD_S1' }],
    description: () =>
      t`Day of the year in the first vegetation growing season when the Plant Phenology Index reaches its maximum value.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'P_MAXD_S2' }],
    description: () =>
      t`Day of the year in the second vegetation growing season when the Plant Phenology Index reaches its maximum value.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'Q_EOSD_S1' }],
    description: () =>
      t`Day of the year when the first vegetation growing season ends in the time profile of the Plant Phenology Index. A value of the EOSD larger than 365 indicates that the peak of growing season is in the current year and the end of the season is located in the next year.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'R_EOSD_S2' }],
    description: () =>
      t`Day of the year when the second vegetation growing season ends in the time profile of the Plant Phenology Index. A value of the EOSD larger than 365 indicates that the peak of growing season is in the current year and the end of the season is located in the next year.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'S_SOSV_S1' }],
    description: () =>
      t`Value of the Plant Phenology Index at the start of the first vegetation growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'T_SOSV_S2' }],
    description: () =>
      t`Value of the Plant Phenology Index at the start of the second vegetation growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'U_MAXV_S1' }],
    description: () =>
      t`Maximum value that the Plant Phenology Index reaches during the first vegetation growing season i.e. value of the Plant Phenology Index at the maximum season date of the first growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'V_MAXV_S2' }],
    description: () =>
      t`Maximum value that the Plant Phenology Index reaches during the second vegetation growing season i.e. value of the Plant Phenology Index at the maximum season date of the second growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'W_MINV_S1' }],
    description: () =>
      t`The average of the Plant Phenology Index value of the minima on left and right sides of the first season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'X_MINV_S2' }],
    description: () =>
      t`The average of the Plant Phenology Index value of the minima on left and right sides of the second season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'Y_EOSV_S1' }],
    description: () =>
      t`Value of the Plant Phenology Index at the end of the first vegetation growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSP_300M_YEARLY_V2, layerId: 'ZA_EOSV_S2' }],
    description: () =>
      t`Value of the Plant Phenology Index at the end of the second vegetation growing season. Expressed in [m² / m²].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_5KM_HOURLY_V1, layerId: 'LST' }],
    description: () => t`Land Surface Temperature (LST) is estimated from Top-of-Atmosphere (TOA) brightness
temperatures of atmospheric window channels within the infrared range. LST describes processes such as the exchange of energy and water between the land surface and atmosphere, and influences the rate and timing of plant growth.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_5KM_HOURLY_V2, layerId: 'LST' }],
    description: () => t`Land Surface Temperature (LST) is estimated from Top-of-Atmosphere (TOA) brightness
temperatures of atmospheric window channels within the infrared range. LST describes processes such as the exchange of energy and water between the land surface and atmosphere, and influences the rate and timing of plant growth.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3, layerId: 'LST' }],
    description: () => t`Land Surface Temperature, expressed in Kelvin.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT0, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT1, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT2, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT6, layerId: 'GDMP' },
    ],
    description: () =>
      t` GDMP (Gross Dry Matter Productivity) is considered as the amount of biomass that primary producers create in a given length of time, without any losses caused by respiration. The relation between the DMP (Dry matter productivity) and the GDMP is as follows: DMP = GDMP * AR (with AR = Autotrophic respiration factor).`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT1, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT2, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT5, layerId: 'GDMP' },
      { datasourceId: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT6, layerId: 'GDMP' },
    ],
    description: () =>
      t` GDMP (Gross Dry Matter Productivity) is considered as the amount of biomass that primary producers create in a given length of time, without any losses caused by respiration. The relation between the DMP (Dry matter productivity) and the GDMP is as follows: DMP = GDMP * AR (with AR = Autotrophic respiration factor).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'N_CHANGE_CONFIDENCE' }],
    description: () =>
      t`Quality layer regarding the change detection between 0-3 (0 = no change, 3 = high confidence). Note: this layer is only available for products produced in production mode conso or nrt.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'O_DATA_DENSITY_INDICATOR' }],
    description: () =>
      t`Data density indicator showing quality of the EO input data between 0 – 100 (0 = bad, 100 = perfect data).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'A_DISCRETE_CLASSIFICATION' }],
    description: () => t`Main discrete classification according to FAO LCCS scheme.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'M_DISCRETE_CLASSIFICATION_PROBABILITY' },
    ],
    description: () => t`Classification probability, a quality indicator for the discrete classification.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'B_FOREST_TYPE' }],
    description: () => t`Forest type for all pixels where tree cover fraction is bigger than 1%.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'G_BARE_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the bare and sparse vegetation class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'F_CROPS_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the cropland class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'E_TREE_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the forest class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'H_GRASS_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the herbaceous vegetation class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'L_MOSSLICHEN_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the moss & lichen class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'C_PERMANENTWATER_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the permanent inland water bodies class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'I_SEASONALWATER_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the seasonal inland water bodies class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'K_SHRUB_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the shrubland class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'J_SNOW_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the snow & ice class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCC_100M_YEARLY_V3, layerId: 'D_BUILTUP_COVER_FRACTION' }],
    description: () => t`Fractional cover (%) for the built-up class.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_WB_300M_10DAILY_V1, layerId: 'WB' }],
    description: () =>
      t`This product is a 10-daily synthesis product derived from Top of Canopy (TOC) PROVA-V 333 m data. The basic Water Bodies (WB) layer which tells which pixels contain water and which not, defined as permanent and seasonal water bodies, natural and man-made, independently of their size. Include but are not restricted to the lakes of the Global terrestrial Network for lakes.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_WB_1KM_10DAILY_V2, layerId: 'WB' }],
    description: () => t`Information not currently available.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWE_5KM_DAILY_V1, layerId: 'SWE' }],
    description: () =>
      t`Snow Water Equivalent (SWE) is the measure of the amount of water frozen within the snow pack per unit area. In principle, it gives the height of the water column that would form, if the snow pack would melt completely. It is measured and indicated in millimetres [mm]. The retrieval algorithm used here combines information from satellite-based microwave radiometer and optical spectrometer observations with ground based weather station snow depth measurements and produces daily hemispherical scale SWE estimates. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWE_5KM_DAILY_V2, layerId: 'SWE' }],
    description: () =>
      t`Snow Water Equivalent (SWE) is the measure of the amount of water frozen within the snow pack per unit area. In principle, it gives the height of the water column that would form, if the snow pack would melt completely. It is measured and indicated in millimetres [mm]. The retrieval algorithm used here combines information from satellite-based microwave radiometer and optical spectrometer observations with ground based weather station snow depth measurements and produces daily hemispherical scale SWE estimates. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SCE_EUROPE_500M_DAILY_V1, layerId: 'SCE' }],
    description: () =>
      t`The Snow Cover Extent (SCE) product provides information on the Fraction of Snow Cover (FSC) per pixel in percentage (0% – 100%). The SCE is derived from medium resolution optical satellite data. The dataset has the following classes: Outside area of interest (0), Water bodies (20), Cloud mask (30), Polar night (251), Input data error (254), No data (255), and Snow Cover Extent (values between 100 and 200, where the percentage of snow cover can be derived using the formula: SCE = value – 100).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SCE_NH_1KM_DAILY_V1, layerId: 'SCE' }],
    description: () =>
      t`The Snow Cover Extent (SCE) product provides information on the Fraction of Snow Cover (FSC) per pixel in percentage (0% – 100%). The SCE is derived from medium resolution optical satellite data. The dataset has the following classes: Outside area of interest (0), Water bodies (20), Cloud mask (30), Polar night (251), Input data error (254), No data (255), and Snow Cover Extent (values between 100 and 200, where the percentage of snow cover can be derived using the formula: SCE = value – 100).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1, layerId: 'SCE' }],
    description: () =>
      t`The Snow Cover Extent (SCE) product is generated daily in near-real time for the global land areas, excluding Antarctica, based on medium resolution optical satellite data. The snow maps are generated from Sentinel-3 SLSTR data and in parallel from NOAA-20 VIIRS data to assure service continuity in case one satellite or sensor fails. The global SCE product provides information on the Fraction of Snow Cover (FSC) on ground (also in forested areas) per pixel in percentage (0% – 100%) and is extending from 90°N/180°W to 90°S/180°E with a pixel size of 0.01° x 0.01° (approx. 1 km x 1 km). The product is provided within 1 day after the last raw image acquisition per date.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1, layerId: 'UNC' }],
    description: () => t`Snow Cover Extent Uncertainty, provided as unbiased Root Mean Square Error`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_WB_300M_MONTHLY_V2, layerId: 'WB' }],
    description: () =>
      t`The main Water Bodies detection layer (WB) uses the following values: Sea (0), Water (70), No data (251), No water (255). From the Sentinel-2 L1C input reflectances, Water Bodies are detected using the Modified Normalized Difference Water Index (MNDWI), for each input tile`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LIE_500M_DAILY_V1, layerId: 'LIE' }],
    description: () =>
      t`The LIE variable is a classification of lake ice state, with the following classes: Ice cover (10), Open water (30), Cloud (40). Some specific flag values are used: Not interpreted / no satellite input data (50), Sea pixel (60), Land pixel (70).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LIE_250M_DAILY_V2, layerId: 'LIE' }],
    description: () =>
      t`The LIE variable is a classification of lake ice state, with the following classes: Fully snow covered ice (1), Partially snow covered or  snow free ice (2), Open water (3). Some specific flag values are also used for LIE: 0 for missing data, 4 for sea pixels, 5 for cloudy pixels, 6 for land area. LIE 250m uses thresholds on Top-of-Atmosphere (TOA) reflectances for full snow cover, partially snow covered ice/clear ice, and open water.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_WB_100M_MONTHLY_V1, layerId: 'WB' }],
    description: () =>
      t`The main Water Bodies detection layer (WB) uses the following values: Sea (0), Water (70), No data (251), No water (255). From the Sentinel-2 L1C input reflectances, Water Bodies are detected using the Modified Normalized Difference Water Index (MNDWI), for each input tile`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V1, layerId: 'FOBS' },
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2, layerId: 'FOBS' },
    ],
    description: () =>
      t`Fraction of valid LST values (used to calculate statistics) in the compositing period. In this context, a valid LST value corresponds to a clear-sky retrieval, after outlier removal.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V1, layerId: 'MAX' },
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2, layerId: 'MAX' },
    ],
    description: () =>
      t`The aim of 10-day Land Surface Temperature (LST) product is to provide a complete overview of the LST daily cycle over each 10-day compositing for every image pixel. This layer represents the maximum LST values retrieved during the 10-days composite period.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V1, layerId: 'MEDIAN' },
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2, layerId: 'MEDIAN' },
    ],
    description: () =>
      t`The aim of 10-day Land Surface Temperature (LST) product is to provide a complete overview of the LST daily cycle over each 10-day compositing for every image pixel. This layer represents the median LST values retrieved during the 10-days composite period.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V1, layerId: 'MIN' },
      { datasourceId: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2, layerId: 'MIN' },
    ],
    description: () =>
      t`The aim of 10-day Land Surface Temperature (LST) product is to provide a complete overview of the LST daily cycle over each 10-day compositing for every image pixel. This layer represents the minimum LST values retrieved during the 10-days composite period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'CHLAMEAN' }],
    description: () => t`Chlorophyll-a (Chla) in mg/m³, commonly used as a proxy to phytoplankton biomass.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'FCBPROB' }],
    description: () =>
      t`Floating Cyanobacteria probability, indicating the probability of cyanobacteria surface blooms present in the water body.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW1020' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 1020nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW400' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 400nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW412' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 412nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW443' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 443nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW490' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 490nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW510' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 510nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW560' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 560nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW620' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 620nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW665' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 665nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW674' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 674nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW681' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 681nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW709' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 709nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW754' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 754nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW779' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 779nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW885' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 885nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'RW900' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 900nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'TMEAN' }],
    description: () =>
      t`Mean turbidity, which is a key indicator of water clarity, quantifying the haziness of the water and acting as an indicator of underwater light availability. Here TMEAN is derived from total suspended matter (TSM) estimates.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'TSI' }],
    description: () =>
      t`Trophic State Index, referring to the degree at which organic matter accumulates in the water body and is most commonly used in relation to monitoring eutrophication. Here TSI is derived from phytoplankton biomass by proxy of chlorophyll-a.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2, layerId: 'TSMMEAN' }],
    description: () =>
      t`Total suspended matter (TSM) in g/m³, used to quantify the concentration of suspended particles in the water body.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW412' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 412nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW443' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 443nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW490' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 490nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW510' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 510nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW560' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 560nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW620' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 620nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW665' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 665nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW681' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 681nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW709' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 709nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW754' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 754nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW760' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 760nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW779' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 779nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW865' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 865nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW885' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 885nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'RW900' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 900nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'TMEAN' }],
    description: () =>
      t`Mean turbidity, which is a key indicator of water clarity, quantifying the haziness of the water and acting as an indicator of underwater light availability. Here TMEAN is derived from total suspended matter (TSM) estimates.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1, layerId: 'TSI' }],
    description: () =>
      t`Trophic State Index, referring to the degree at which organic matter accumulates in the water body and is most commonly used in relation to monitoring eutrophication. Here TSI is derived from phytoplankton biomass by proxy of chlorophyll-a.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW1020' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 1020nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW400' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 400nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW412' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 412nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW443' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 443nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW490' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 490nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW510' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 510nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW560' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 560nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW620' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 620nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW665' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 665nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW674' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 674nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW681' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 681nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW709' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 709nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW754' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 754nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW760' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 760nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW764' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 764nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW767' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 767nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW779' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 779nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW865' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 865nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW885' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 885nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW900' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 900nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'RW940' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 940nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'TMEAN' }],
    description: () =>
      t`Mean turbidity, which is a key indicator of water clarity, quantifying the haziness of the water and acting as an indicator of underwater light availability. Here TMEAN is derived from total suspended matter (TSM) estimates.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1, layerId: 'TSI' }],
    description: () =>
      t`Trophic State Index, referring to the degree at which organic matter accumulates in the water body and is most commonly used in relation to monitoring eutrophication. Here TSI is derived from phytoplankton biomass by proxy of chlorophyll-a.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW1375' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 1375, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW1610' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 1610, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW2190' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 2190, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW443' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 443, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW490' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 490, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW560' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 560, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW665' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 665, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW705' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 705, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW740' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 740, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW783' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 783, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW842' }],
    description: () =>
      t`Fully normalized water-leaving reflectance at the waveband 842, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW865' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 865nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'RW945' }],
    description: () =>
      t`Fully normalized water leaving reflectances at the waveband 945nm, using most representative spectrum within the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'TMEAN' }],
    description: () =>
      t`Mean turbidity, which is a key indicator of water clarity, quantifying the haziness of the water and acting as an indicator of underwater light availability. Here TMEAN is derived from total suspended matter (TSM) estimates.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1, layerId: 'TSI' }],
    description: () =>
      t`Trophic State Index, referring to the degree at which organic matter accumulates in the water body and is most commonly used in relation to monitoring eutrophication. Here TSI is derived from phytoplankton biomass by proxy of chlorophyll-a.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LCM_10M_YEARLY_V1, layerId: 'LCM10' }],
    description: () => t`Land Cover Map at 10m resolution with 11 different land cover classes.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_TCD_10M_YEARLY_V1, layerId: 'TCD10' }],
    description: () => t`Tree Cover Density expressed as percentage of tree cover at 10 m resolution.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LIE_500M_DAILY_V2, layerId: 'LIE' }],
    description: () =>
      t`The LIE variable is a classification of lake ice state, with the following classes: Fully snow covered ice (1), Partially snow covered or  snow free ice (2), Open water (3). Some specific flag values are also used for LIE: 0 for missing data, 4 for sea pixels, 5 for cloudy pixels, 6 for land area. LIE 250m uses thresholds on Top-of-Atmosphere (TOA) reflectances for full snow cover, partially snow covered ice/clear ice, and open water.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'Z_SSF' }],
    description: () =>
      t`Surface soil moisture (SSM) retrieval from scatterometer data has certain limitations: it cannot be retrieved when the surface is frozen or covered by snow, dense vegetation, or water. Whereas dense vegetation and water are almost static factors, the freeze/thaw cycle is dynamic. The frozen state of the surface is recorded within the surface state flag (SSF), which is based on interpolated meteorological data.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI001' }],
    description: () =>
      t`SWI computed with a characteristic time length of 1 day. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI005' }],
    description: () =>
      t`SWI computed with a characteristic time length of 5 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI010' }],
    description: () =>
      t`SWI computed with a characteristic time length of 10 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI015' }],
    description: () =>
      t`SWI computed with a characteristic time length of 15 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI020' }],
    description: () =>
      t`SWI computed with a characteristic time length of 20 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI040' }],
    description: () =>
      t`SWI computed with a characteristic time length of 40 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI060' }],
    description: () =>
      t`SWI computed with a characteristic time length of 60 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4, layerId: 'SWI100' }],
    description: () =>
      t`SWI computed with a characteristic time length of 100 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'Z_SSF' }],
    description: () =>
      t`Surface soil moisture (SSM) retrieval from scatterometer data has certain limitations: it cannot be retrieved when the surface is frozen or covered by snow, dense vegetation, or water. Whereas dense vegetation and water are almost static factors, the freeze/thaw cycle is dynamic. The frozen state of the surface is recorded within the surface state flag (SSF), which is based on interpolated meteorological data.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI002' }],
    description: () =>
      t`SWI computed with a characteristic time length of 1 day. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI005' }],
    description: () =>
      t`SWI computed with a characteristic time length of 5 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI010' }],
    description: () =>
      t`SWI computed with a characteristic time length of 10 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI015' }],
    description: () =>
      t`SWI computed with a characteristic time length of 15 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI020' }],
    description: () =>
      t`SWI computed with a characteristic time length of 20 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI040' }],
    description: () =>
      t`SWI computed with a characteristic time length of 40 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI060' }],
    description: () =>
      t`SWI computed with a characteristic time length of 60 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V2, layerId: 'SWI100' }],
    description: () =>
      t`SWI computed with a characteristic time length of 100 days. The Soil Water index (SWI) provides global daily information about moisture conditions in different soil depths. Near Real Time Data uses the H SAF H28 SSM product as input data. The Archive of ASCAT SWI uses reprocessed SSM data from TU Wien. `,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI001' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI005' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI010' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI015' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI020' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI040' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI060' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4, layerId: 'SWI100' }],
    description: () => t`Soil Water Index at different time lengths.`,
  },

  // EVOLAND
  {
    match: [
      { datasourceId: EVOLAND_C01_CONTINUOUS_FOREST_MONITORING, layerId: 'C01-CONTINUOUS-FOREST-MONITORING' },
    ],
    description: () =>
      `The Continuous Forest Monitoring prototype, provides pixel-based information on the location and timing of tree cover disturbances. At a spatial resolution of 10 m, the layer provides the month of the year in which a disturbance of the tree population was detected.`,
  },
  {
    match: [{ datasourceId: EVOLAND_C02_FOREST_DISTURBANCE, layerId: 'C02-FOREST-DISTURBANCE' }],
    description: () =>
      `The Disturbance Agent classification maps the cause, i.e. the driver or agent of a tree cover disturbance. The following classes are detected on a pixel level with 10 m spatial resolution:`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C02_FOREST_DISTURBANCE,
        layerId: 'C02-FOREST-DISTURBANCE-BARK-BEETLE-PROBABILITY',
      },
    ],
    description: () =>
      `The Disturbance Agent probability layer provides information about the probability of the assigned classes. As the agent classification is not always unambiguous (due to the spectral similarity of classes), the probabilities provide additional information to interpret the results of the hard classification by showing to which classes the probabilities for different agents might tend, whether clearly towards a certain class or similar for more than one class.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C02_FOREST_DISTURBANCE,
        layerId: 'C02-FOREST-DISTURBANCE-CLEAR-CUT-CLEARING-PROBABILITY',
      },
    ],
    description: () =>
      `The Disturbance Agent probability layer provides information about the probability of the assigned classes. As the agent classification is not always unambiguous (due to the spectral similarity of classes), the probabilities provide additional information to interpret the results of the hard classification by showing to which classes the probabilities for different agents might tend, whether clearly towards a certain class or similar for more than one class.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C02_FOREST_DISTURBANCE,
        layerId: 'C02-FOREST-DISTURBANCE-HEALTHY-TREES-PROBABILITY',
      },
    ],
    description: () =>
      `The Disturbance Agent probability layer provides information about the probability of the assigned classes. As the agent classification is not always unambiguous (due to the spectral similarity of classes), the probabilities provide additional information to interpret the results of the hard classification by showing to which classes the probabilities for different agents might tend, whether clearly towards a certain class or similar for more than one class.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C02_FOREST_DISTURBANCE,
        layerId: 'C02-FOREST-DISTURBANCE-SALVAGE-LOGGING-PROBABILITY',
      },
    ],
    description: () =>
      `The Disturbance Agent probability layer provides information about the probability of the assigned classes. As the agent classification is not always unambiguous (due to the spectral similarity of classes), the probabilities provide additional information to interpret the results of the hard classification by showing to which classes the probabilities for different agents might tend, whether clearly towards a certain class or similar for more than one class.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C02_FOREST_DISTURBANCE,
        layerId: 'C02-FOREST-DISTURBANCE-STORM-PROBABILITY',
      },
    ],
    description: () =>
      `The Disturbance Agent probability layer provides information about the probability of the assigned classes. As the agent classification is not always unambiguous (due to the spectral similarity of classes), the probabilities provide additional information to interpret the results of the hard classification by showing to which classes the probabilities for different agents might tend, whether clearly towards a certain class or similar for more than one class.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C02_FOREST_DISTURBANCE,
        layerId: 'C02-FOREST-DISTURBANCE-WILDFIRE-PROBABILITY',
      },
    ],
    description: () =>
      `The Disturbance Agent probability layer provides information about the probability of the assigned classes. As the agent classification is not always unambiguous (due to the spectral similarity of classes), the probabilities provide additional information to interpret the results of the hard classification by showing to which classes the probabilities for different agents might tend, whether clearly towards a certain class or similar for more than one class.`,
  },
  {
    match: [{ datasourceId: EVOLAND_C03_FOREST_BIOMASS, layerId: 'C03-BIOMASS' }],
    description: () =>
      `The Above-Ground Woody Biomass (AGB) is a pixel-based mapping of the biomass of tree covered areas in t/ha and with a 10 m spatial resolution. The AGB is mapped on an annual basis.`,
  },
  {
    match: [{ datasourceId: EVOLAND_C03_FOREST_BIOMASS, layerId: 'C03-CANOPY-HEIGHT' }],
    description: () =>
      `The Forest Canopy Height (FCH; alternatively: Tree Cover Canopy Height) maps the height of the tree canopy above ground in meters. The pixel-based product has a spatial resolution of 10 m and is implemented on an annual basis.`,
  },
  {
    match: [{ datasourceId: EVOLAND_C04_COVER_CROP_TYPE, layerId: 'C04-COVER-CROP-TYPE' }],
    description: () =>
      `The Cover Crop Type distinguishes two broad classes of cover crops: "grass-like" species, such as oats and rye, and "leaf-rich & mixed" types, including mustard, oilseed crops, and seed blends. Based on the Copernicus High-Resolution Layers on Vegetated Land Cover Characteristics, the map distinguishes parcels with "winter crops" and with "no secondary crop". The two actual cover crop classes are classified based on Sentinel-2 NDVI time series.`,
  },
  {
    match: [{ datasourceId: EVOLAND_C05_GRASSLAND_CROPLAND_GPP, layerId: 'C05-CROP-GRASSLAND-GPP' }],
    description: () =>
      `Gross Primary Production (GPP, [gC/m²/day]) is modelled at 10 m resolution for each decade in cropland and grassland. GPP is modelled using the same Light Use Efficiency model as used for the CLMS GPP (1). However, the model was adjusted to improve resolution (from 300 m to 10 m) and performance in grassland and cropland (i.e. by calibrating the LUE term). In addition, the temperature stress term was adjusted to reduce the model bias in spring, and a drought stress factor based on soil water content and the ratio of actual versus potential evapotranspiration was used to incorporate the effect of drought on photosynthesis. 
    [1](https://land.copernicus.eu/en/products/vegetation/gross-primary-production-v1-0-300m)`,
  },
  {
    match: [
      { datasourceId: EVOLAND_C06_SMALL_LANDSCAPE_FEATURES, layerId: 'C06-SMALL-LANDSCAPE-FEATURES-CHANGE' },
    ],
    description: () =>
      `This layer tracks changes in small landscape features between two points in time, at a 5 m spatial resolution. Each pixel is classified based on whether an SLF appeared or disappeared during the time period.`,
  },
  {
    match: [{ datasourceId: EVOLAND_C06_SMALL_LANDSCAPE_FEATURES, layerId: 'C06-SMALL-LANDSCAPE-FEATURES' }],
    description: () =>
      `This layer maps small landscape features at a 5-meter spatial resolution, providing pixel-level information about the presence and type of SLF.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C07_IMPROVED_WATER_BODIES_MAPPING,
        layerId: 'C07-IMPROVED-WATER-BODIES-MAPPING',
      },
    ],
    description: () =>
      `Water body mapping at a spatial resolution of 10 m. Provides pixel-based information on the presence of ephemeral water bodies (1) and permanent water bodies (2) or land/no data (0).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C08_CONTINUOUS_IMPERVIOUSNESS_MONITORING,
        layerId: 'C08-CONTINUOUS-IMPERVIOUSNESS-MONITORING-CHANGE',
      },
    ],
    description: () =>
      `The imperviousness density change monitoring prototype provides in the spatial resolution of 5 m the degree of imperviousness change (-100% - +100%). Negative values indicate a reduction in imperviousness, such as the removal of buildings or paved surfaces. A value of 0% signifies no change between the two observation periods; whether the area remained sealed or unsealed. Positive values reflect new artificial constructions or sealed surfaces. This prototype supports urban development monitoring and promotes planning for greener, more sustainable cities.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C08_CONTINUOUS_IMPERVIOUSNESS_MONITORING,
        layerId: 'C08-CONTINUOUS-IMPERVIOUSNESS-MONITORING-DEGREE',
      },
    ],
    description: () =>
      `The continuous imperviousness monitoring prototype provides at a spatial resolution of 5 m, the sealing density in the range from 0% to 100%. Values near 0% indicate permeable surfaces such as natural soils, while values approaching 100% represent highly impervious, densely built-up artificial surfaces. This continuous imperviousness monitoring prototype helps monitoring urban growth, managing flood risk, protecting biodiversity, or planning greener cities.`,
  },

  {
    match: [
      { datasourceId: EVOLAND_C09_AUTOMATED_LAND_USE_MAPPING, layerId: 'C09-01-AUTOMATED-LAND-USE-MAPPING' },
    ],
    description:
      () => `This layer represents areas where land cover has changed between two dates. It contains three bands, each providing specific information:  
    `,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C09_AUTOMATED_LAND_USE_MAPPING,
        layerId: 'C09-02-AUTOMATED-LAND-USE-MAPPING-START',
      },
    ],
    description: () => `Shows the land cover classification of each pixel at the start of the time period  
    `,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C09_AUTOMATED_LAND_USE_MAPPING,
        layerId: 'C09-03-AUTOMATED-LAND-USE-MAPPING-END',
      },
    ],
    description: () => `Shows the land cover classification of each pixel at the end of the time period  
    `,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-BARE-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the bare class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-BUILT-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the built-up class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-HERBACEOUS-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the herbaceous vegetation class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-PREDICTION',
      },
    ],
    description: () =>
      `The LSC map distinguishes between 9 classes that are mapped at a 10 m resolution for individual Sentinel-2 scenes: tree, shrubs, herbaceous vegetation, bare, water, snow/Ice, built-up, shadow, and cloud.`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-SNOW-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the snow and ice class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-WATER-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the water class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-WOODY-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the tree class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-SNOW-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the snow and ice class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-WATER-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the water class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-TREE-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the tree class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-SHRUB-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the shrub class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-CLOUD-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the cloud class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      {
        datasourceId: EVOLAND_C10_LAND_SURFACE_CHARACTERISTICS,
        layerId: 'C10-LAND-SURFACE-CHARACTERISTICS-SHADOW-PROBABILITY',
      },
    ],
    description: () =>
      `The probability of the shadow class. Values range between 0 (low probability) and 1 (high probability).`,
  },
  {
    match: [
      { datasourceId: EVOLAND_C11_ON_DEMAND_LAND_COVER_MAPPING, layerId: 'C11-ON-DEMAND-LAND-COVER-MAPPING' },
    ],
    description: () =>
      `The forest management type layer consists of 9 forest management classes that are mapped for the year 2020 at a 10 m resolution.`,
  },
  {
    match: [{ datasourceId: EVOLAND_C12_TREE_TYPES, layerId: 'C12-TREE-TYPES' }],
    description: () =>
      `The Tree Types Mapping prototype provides information on the dominant tree species for a demonstration site in Central Europe`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1, layerId: 'LIE' }],
    description: () =>
      t`The Lake Ice Coverage (LIE) is monitored using optical satellite data and it classifies a section of the freshwater body as 1) Fully snow covered ice; 2) Partially snow covered ice/clear ice; 3) Open water. Classification is provided only for cloud free pixels, with dedicated cloud mask. The gridded data product covers Northern-Europe with 250m (0.0025 degree) resolution. The LIE product can have several important applications from climate change monitoring and hydrological forecasting to winter transport and recreational activity on lakes.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1, layerId: 'H_TSEBPT' }],
    description: () => t`Sensible heat flux calculated by the TSEB-PT model. Unit: W/m2`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1, layerId: 'LE_TSEBPT' }],
    description: () => t`Latent heat flux calculated by the TSEB-PT model. Unit: W/m2`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'A_ET_ENSEMBLE' }],
    description: () => t`Actual evapotranspiration calculated by the Ensemble model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'B_E_ENSEMBLE' }],
    description: () => t`Soil evaporation calculated by the Ensemble model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'C_T_ENSEMBLE' }],
    description: () => t`Canopy transpiration calculated by the Ensemble model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'D_ET_STD' }],
    description: () => t`Per pixel standard deviation between TSEB-PT and ETLook model ET. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'E_E_STD' }],
    description: () => t`Per pixel standard deviation between TSEB-PT and ETLook model E. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'F_T_STD' }],
    description: () => t`Per pixel standard deviation  between TSEB-PT and ETLook model T. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'G_NOBS' }],
    description: () => t`Per pixel number of cloud free observations in a given dekad.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'H_GFD' }],
    description: () =>
      t`Per pixel average gap-filling distance (in days) for cloudy pixels in a given dekad. Unit in days`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'I_FLAG' }],
    description: () => t`Per pixel annotation flag indicating quality or other limitations`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'J_ET_ETLOOK' }],
    description: () => t`Actual evapotranspiration calculated by the ETLook model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'K_E_ETLOOK' }],
    description: () => t`Soil evaporation calculated by the ETLook model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'L_T_ETLOOK' }],
    description: () => t`Canopy transpiration calculated by the ETLook model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'M_ET_TSEBPT' }],
    description: () => t`Actual evapotranspiration calculated by the TSEB-PT model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'N_E_TSEBPT' }],
    description: () => t`Soil evaporation calculated by the TSEB-PT model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1, layerId: 'O_T_TSEBPT' }],
    description: () => t`Canopy transpiration calculated by the TSEB-PT model. Unit: mm/day`,
  },
  {
    match: [{ datasourceId: CDAS_LANDSAT_MOSAIC, layerId: '2-FALSE-COLOUR' }],
    description: () =>
      t`This is a simple RGB composite with NIR band B04 in the red channel, red band B03 in the green channel and green band B02 in the blue channel. The script is useful for plant density and health monitoring, as vegetation (displayed in red) heavily reflects NIR light while absorbing red. The band 4 also penetrates atmospheric haze, and distinguishes between land and water. Cities and exposed ground are grey or tan, and water appears blue or black.`,
  },
  {
    match: [{ datasourceId: CDAS_LANDSAT_MOSAIC, layerId: '4-NDMI' }],
    description: () =>
      t`The NDMI is a normalised difference moisture index, that uses NIR and SWIR bands to display moisture. The SWIR band reflects changes in both the vegetation water content and the spongy mesophyll structure in vegetation canopies, while the NIR reflectance is affected by leaf internal structure and leaf dry matter content but not by water content. The combination of the NIR with the SWIR removes variations induced by leaf internal structure and leaf dry matter content, improving the accuracy in retrieving the vegetation water content. The amount of water available in the internal leaf structure largely controls the spectral reflectance in the SWIR interval of the electromagnetic spectrum. SWIR reflectance is therefore negatively related to leaf water content.`,
  },
  {
    match: [{ datasourceId: CDAS_LANDSAT_MOSAIC, layerId: '7-NDSI' }],
    description: () =>
      t`The Landsat normalized difference snow index is a ratio of two bands: the Green band (B02) and the SWIR Band (B05). Values above 0.42 are usually snow. NDSI can be used to differentiate between cloud and snow cover as snow absorbs in the short-wave infrared light, but reflects the visible light, whereas cloud is generally reflective in both wavelengths. In the visualisation script snow cover is represented in bright vivid blue.`,
  },

  {
    match: [{ datasourceId: CDAS_LANDSAT_MOSAIC, layerId: '3-NDVI' }],
    description: () =>
      t`The normalised difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1 to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1).`,
  },
  {
    match: [{ datasourceId: CDAS_LANDSAT_MOSAIC, layerId: '6-NDWI' }],
    description: () =>
      t`The NDWI is used to monitor changes related to water content in water bodies. As water bodies strongly absorb light in visible to infrared electromagnetic spectrum, NDWI uses green and near infrared bands to highlight water bodies. It is sensitive to built-up land and can result in over-estimation of water bodies.`,
  },
  {
    match: [{ datasourceId: CDAS_LANDSAT_MOSAIC, layerId: '5-SWIR' }],
    description: () =>
      t`Short wave infrared (SWIR) measurements can help scientists estimate how much water is present in plants and soil, as water absorbs SWIR wavelengths. Short wave infrared bands (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands) are also useful for distinguishing between cloud types (water clouds versus ice clouds), snow and ice, all of which appear white in visible light. In this composite vegetation appears in shades of green, soils and built-up areas are in various shades of brown, and water appears black. Newly burned land reflects strongly in SWIR bands, making them valuable for mapping fire damages. Each rock type reflects shortwave infrared light differently, making it possible to map out geology by comparing reflected SWIR light.`,
  },
  {
    match: [{ datasourceId: CDAS_LANDSAT_MOSAIC, layerId: '1-TRUE-COLOUR' }],
    description: () =>
      t`The true colour product maps Landsat bi-monthly mosaic band values B03, B02, and B01 which roughly correspond to red, green, and blue part of the spectrum, respectively, to R, G, and B components. The result is a true colour product, that is a good representation of the Earth as humans would see it naturally.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V3, layerId: 'NDVI' }],
    description: () =>
      t`The Normalized Difference Vegetation Index is a spectral index indicating the greenness of the vegetation.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V3, layerId: 'NDVI-UNCERTAINTY' }],
    description: () =>
      t`Uncertainty of the NDVI is calculated by error propagation of the uncertainty associated to input spectral surface reflectances.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NDVI_300M_10DAILY_V3, layerId: 'NOBS' }],
    description: () =>
      t`Number of clear-sky surface reflectance in the dekad time window, minimum over the spectral bands used for the NDVI calculation.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSWT_NRT_GLOBAL_1KM_10DAILY_V1, layerId: 'LSWT' }],
    description: () => t`Lake surface skin temperature, weighted average over the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1, layerId: 'LSWT' }],
    description: () => t`Lake surface skin temperature, weighted average over the aggregation period.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'CHLAMEAN' }],
    description: () => t`Mean concentration of chlorophyll-a (in the observation period).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'FCBPROB' }],
    description: () =>
      t`Probability of floating cyanobacteria (with a range of values from 0 to 1 indicating probability of cyanobacteria presence – the closer the value is to 1, the higher the probability).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW1375' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 1375nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW1610' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 1610nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW2190' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 2190nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW443' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 443nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW490' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 490nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW560' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 560nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW665' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 665nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW705' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 705nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW740' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 740nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW783' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 783nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW842' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 842nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW865' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 865nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'RW945' }],
    description: () => t`Representative spectrum of fully normalised water-leaving reflectance at 945nm.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'TMEAN' }],
    description: () =>
      t`Mean of turbidity in Nephelometric Turbidity Units (NTU) (in the observation period).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'TSI' }],
    description: () =>
      t`Trophic state index (TSI) obtained from chlorophyll-a observations, averaged over the observation period. The TSI has a value of 0, 10, 20, 30, 40, 50, 60, 70, 80, 90, or 100 corresponding to the classes given in Carlson (1977), where 0-40 are oligotrophic, 40-60 mesotrophic, 60-80 eutrophic, and 80-100 hypereutrophic.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2, layerId: 'TSMMEAN' }],
    description: () => t`Mean of concentration of total suspended matter (in the observation period).`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0, layerId: '5_LAFTER' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1, layerId: '5_LAFTER' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2, layerId: '5_LAFTER' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6, layerId: '5_LAFTER' },
    ],
    description: () => t`Length of the semi-period after the dekadal date of the compositing window [days].`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0, layerId: '1_LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1, layerId: '1_LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2, layerId: '1_LAI' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6, layerId: '1_LAI' },
    ],
    description: () =>
      t`LAI (Leaf Area Index) is defined as half the total area of green elements of the canopy per unit horizontal ground area. It is expressed in m²/m².`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0, layerId: '4_LBEFORE' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1, layerId: '4_LBEFORE' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2, layerId: '4_LBEFORE' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6, layerId: '4_LBEFORE' },
    ],
    description: () => t`Length of the semi-period before the dekadal date of the compositing window [days].`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0, layerId: '3_NOBS' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1, layerId: '3_NOBS' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2, layerId: '3_NOBS' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6, layerId: '3_NOBS' },
    ],
    description: () => t`Number of available valid instantaneous LAI values in the compositing window.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0, layerId: '2_RMSE' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1, layerId: '2_RMSE' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2, layerId: '2_RMSE' },
      { datasourceId: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6, layerId: '2_RMSE' },
    ],
    description: () =>
      t`RMSE is computed between the final dekadal LAI value and the available valid instantaneous values in the compositing window. It is expressed in [m²/m²].`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0, layerId: '1_FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1, layerId: '1_FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2, layerId: '1_FAPAR' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6, layerId: '1_FAPAR' },
    ],
    description: () =>
      t`FAPAR represents the fraction of photosynthetically active radiation [0.4-0.7 μm] that is absorbed by vegetation. FAPAR is defined as instantaneous at 10:00 local time.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0, layerId: '5_LENGTH_AFTER' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1, layerId: '5_LENGTH_AFTER' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2, layerId: '5_LENGTH_AFTER' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6, layerId: '5_LENGTH_AFTER' },
    ],
    description: () => t`Length of the semi-period after the dekadal date of the compositing window [days].`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0, layerId: '4_LENGTH_BEFORE' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1, layerId: '4_LENGTH_BEFORE' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2, layerId: '4_LENGTH_BEFORE' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6, layerId: '4_LENGTH_BEFORE' },
    ],
    description: () => t`Length of the semi-period before the dekadal date of the compositing window [days].`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0, layerId: '3_NOBS' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1, layerId: '3_NOBS' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2, layerId: '3_NOBS' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6, layerId: '3_NOBS' },
    ],
    description: () => t`Number of available valid instantaneous FAPAR values in the compositing window.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0, layerId: '2_RMSE' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1, layerId: '2_RMSE' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2, layerId: '2_RMSE' },
      { datasourceId: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6, layerId: '2_RMSE' },
    ],
    description: () =>
      t`RMSE is computed between the final dekadal FAPAR value and the available valid instantaneous values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0, layerId: '1_FCOVER' }],
    description: () =>
      t`FCOVER is defined as the fraction of ground surface covered by green vegetation as seen from the nadir direction.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0, layerId: '2_RMSE' }],
    description: () =>
      t`RMSE is computed between the final dekadal FCOVER value and the available valid instantaneous values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0, layerId: '3_NOBS' }],
    description: () => t`Number of available valid instantaneous FCOVER values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0, layerId: '4_LBEFORE' }],
    description: () => t`Length of the semi-period before the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0, layerId: '5_LAFTER' }],
    description: () => t`Length of the semi-period after the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1, layerId: '1_FCOVER' }],
    description: () =>
      t`FCOVER is defined as the fraction of ground surface covered by green vegetation as seen from the nadir direction.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1, layerId: '2_RMSE' }],
    description: () =>
      t`RMSE is computed between the final dekadal FCOVER value and the available valid instantaneous values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1, layerId: '3_NOBS' }],
    description: () => t`Number of available valid instantaneous FCOVER values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1, layerId: '4_LBEFORE' }],
    description: () => t`Length of the semi-period before the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1, layerId: '5_LAFTER' }],
    description: () => t`Length of the semi-period after the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2, layerId: '1_FCOVER' }],
    description: () =>
      t`FCOVER is defined as the fraction of ground surface covered by green vegetation as seen from the nadir direction.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2, layerId: '2_RMSE' }],
    description: () =>
      t`RMSE is computed between the final dekadal FCOVER value and the available valid instantaneous values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2, layerId: '3_NOBS' }],
    description: () => t`Number of available valid instantaneous FCOVER values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2, layerId: '4_LBEFORE' }],
    description: () => t`Length of the semi-period before the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2, layerId: '5_LAFTER' }],
    description: () => t`Length of the semi-period after the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6, layerId: '1_FCOVER' }],
    description: () =>
      t`FCOVER is defined as the fraction of ground surface covered by green vegetation as seen from the nadir direction.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6, layerId: '2_RMSE' }],
    description: () =>
      t`RMSE is computed between the final dekadal FCOVER value and the available valid instantaneous values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6, layerId: '3_NOBS' }],
    description: () => t`Number of available valid instantaneous FCOVER values in the compositing window.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6, layerId: '4_LBEFORE' }],
    description: () => t`Length of the semi-period before the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6, layerId: '5_LAFTER' }],
    description: () => t`Length of the semi-period after the dekadal date of the compositing window [days].`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_UA_LCU_2018_VECTOR, layerId: 'CLMS_UA_LCU_S2018_V025ha' }],
    title: () => t`Land Cover and Land Use, 3-yearly, 2018`,
    description: () =>
      t`Provides land cover and land use data in 764 Functional Urban Areas (FUA) with more than 50,000 inhabitants in EEA38 countries and the United Kingdom for the 2018 reference year. The dataset maps land cover and land use for 17 urban classes with the Minimum Mapping Unit (MMU) of 0.25 ha and for 9 rural classes with the MMU of 1 ha and is available as vector data. The revised 2018 dataset is now aligned with the 2021 FUA boundaries, except for the 26 new FUAs that have no correspondence in 2018.`,
    shortDescription: () => t`UA 2018 LCLU (MMU 0.25/1 ha)`,
    legend: {
      type: 'discrete',
      items: [
        {
          color: '#800000',
          label: 'Continuous urban fabric (S.L. > 80%)',
        },
        {
          color: '#bf0000',
          label: 'Discontinuous dense urban fabric (S.L.: 50% - 80%)',
        },
        {
          color: '#ff4040',
          label: 'Discontinuous medium density urban fabric (S.L.: 30% - 50%)',
        },
        {
          color: '#ff8080',
          label: 'Discontinuous low density urban fabric (S.L.: 10% - 30%)',
        },
        {
          color: '#ffbfbf',
          label: 'Discontinuous very low density urban fabric (S.L. < 10%)',
        },
        {
          color: '#cc6666',
          label: 'Isolated structures',
        },
        {
          color: '#cc4df2',
          label: 'Industrial, commercial, public, military and private units',
        },
        {
          color: '#959595',
          label: 'Fast transit roads and associated land',
        },
        {
          color: '#b3b3b3',
          label: 'Other roads and associated land',
        },
        {
          color: '#595959',
          label: 'Railways and associated land',
        },
        {
          color: '#e6cccc',
          label: 'Port areas',
        },
        {
          color: '#e6cce6',
          label: 'Airports',
        },
        {
          color: '#734d37',
          label: 'Mineral extraction and dump sites',
        },
        {
          color: '#b9a56e',
          label: 'Construction sites',
        },
        {
          color: '#874545',
          label: 'Land without current use',
        },
        {
          color: '#8cdc00',
          label: 'Green urban areas',
        },
        {
          color: '#afd2a5',
          label: 'Sports and leisure facilities',
        },
        {
          color: '#ffffa8',
          label: 'Arable land (annual crops)',
        },
        {
          color: '#f2a64d',
          label: 'Permanent crops',
        },
        {
          color: '#e6e64d',
          label: 'Pastures',
        },
        {
          color: '#ffe64d',
          label: 'Complex and mixed cultivation patterns',
        },
        {
          color: '#008c00',
          label: 'Forests',
        },
        {
          color: '#ccf24d',
          label: 'Herbaceous vegetation associations',
        },
        {
          color: '#ccffcc',
          label: 'Open spaces with little or no vegetations',
        },
        {
          color: '#a6a6ff',
          label: 'Wetlands',
        },
        {
          color: '#80f2e6',
          label: 'Water',
        },
      ],
    },
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_UA_LCU_2021_VECTOR, layerId: 'CLMS_UA_LCU_S2021_V025ha' }],
    title: () => t`Land Cover and Land Use, 3-yearly, 2021`,
    description: () =>
      t`Provides land cover and land use data in 790 Functional Urban Areas (FUA) with more than 50,000 inhabitants in EEA38 countries and the United Kingdom for the 2021 reference year. The dataset maps land cover and land use for 19 urban classes with the Minimum Mapping Unit (MMU) of 0.25 ha and for 9 rural classes with the MMU of 1 ha and is available as vector data.`,
    shortDescription: () => t`UA 2021 LCLU (MMU 0.25/1 ha)`,
    legend: {
      type: 'discrete',
      items: [
        {
          color: '#800000',
          label: 'Continuous urban fabric (S.L. : > 80%)',
        },
        {
          color: '#bf0000',
          label: 'Discontinuous dense urban fabric (S.L. : 50% - 80%)',
        },
        {
          color: '#ff4040',
          label: 'Discontinuous medium density urban fabric (S.L. : 30% - 50%)',
        },
        {
          color: '#ff8080',
          label: 'Discontinuous low density urban fabric (S.L. : 10% - 30%)',
        },
        {
          color: '#ffbfbf',
          label: 'Discontinuous very low density urban fabric (S.L. : < 10%)',
        },
        {
          color: '#cc6666',
          label: 'Isolated structures',
        },
        {
          color: '#cc4df2',
          label: 'Industrial, commercial, public, military and private units',
        },
        {
          color: '#959595',
          label: 'Fast transit roads and associated land',
        },
        {
          color: '#b3b3b3',
          label: 'Other roads and associated land',
        },
        {
          color: '#595959',
          label: 'Railways and associated land',
        },
        {
          color: '#e6cccc',
          label: 'Port areas',
        },
        {
          color: '#e6cce6',
          label: 'Airports',
        },
        {
          color: '#734d37',
          label: 'Mineral extraction and dump sites',
        },
        {
          color: '#b9a56e',
          label: 'Construction sites',
        },
        {
          color: '#874545',
          label: 'Land without current use',
        },
        {
          color: '#8cdc00',
          label: 'Green urban areas (Public access)',
        },
        {
          color: '#74b800',
          label: 'Green urban areas (Private access)',
        },
        {
          color: '#5a8f00',
          label: 'Green urban areas (Unknown access conditions)',
        },
        {
          color: '#afd2a5',
          label: 'Sports and leisure facilities',
        },
        {
          color: '#ffffa8',
          label: 'Arable land (annual crops)',
        },
        {
          color: '#f2a64d',
          label: 'Permanent crops (vineyards, fruit trees, olive groves)',
        },
        {
          color: '#e6e64d',
          label: 'Pastures',
        },
        {
          color: '#ffe64d',
          label: 'Complex and mixed cultivation patterns',
        },
        {
          color: '#008c00',
          label: 'Forests',
        },
        {
          color: '#ccf24d',
          label: 'Herbaceous vegetation associations (natural grassland, moors...)',
        },
        {
          color: '#ccffcc',
          label: 'Open spaces with little or no vegetation (beaches, dunes, bare rocks, glaciers)',
        },
        {
          color: '#a6a6ff',
          label: 'Wetlands',
        },
        {
          color: '#80f2e6',
          label: 'Water',
        },
        {
          color: '#ffffff',
          label: 'No data (Clouds and shadows)',
        },
        {
          color: '#000000',
          label: 'No data (Missing imagery)',
        },
      ],
    },
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR, layerId: 'CLMS_UA_LCUC_C2018-2021_V010ha' },
    ],
    title: () => t`Land Cover and Land Use Change, 3-yearly, 2018-2021`,
    description: () =>
      t`Provides land cover and land use change data between the 2018 and 2021 Urban Atlas layers. The Minimum Mapping Unit (MMU) varies from 0.1 ha to 0.25 ha depending on the class. The Minimum Mapping Width (MMW) is 10 m, and the dataset is available as vector data.`,
    shortDescription: () => t`UA 2018–2021 LCLU Change (MMU 0.1–0.25 ha)`,
    legend: {
      type: 'discrete',
      items: [
        {
          color: '#800000',
          label: 'Continuous urban fabric (S.L.: > 80%)',
        },
        {
          color: '#bf0000',
          label: 'Discontinuous dense urban fabric (S.L.: 50% - 80%)',
        },
        {
          color: '#ff4040',
          label: 'Discontinuous medium density urban fabric (S.L.: 30% - 50%)',
        },
        {
          color: '#ff8080',
          label: 'Discontinuous low density urban fabric (S.L.: 10% - 30%)',
        },
        {
          color: '#ffbfbf',
          label: 'Discontinuous very low density urban fabric (S.L.: < 10%)',
        },
        {
          color: '#cc6666',
          label: 'Isolated structures',
        },
        {
          color: '#cc4df2',
          label: 'Industrial, commercial, public, military and private units',
        },
        {
          color: '#959595',
          label: 'Fast transit roads and associated land',
        },
        {
          color: '#b3b3b3',
          label: 'Other roads and associated land',
        },
        {
          color: '#595959',
          label: 'Railways and associated land',
        },
        {
          color: '#e6cccc',
          label: 'Port areas',
        },
        {
          color: '#e6cce6',
          label: 'Airports',
        },
        {
          color: '#734d37',
          label: 'Mineral extraction and dump sites',
        },
        {
          color: '#b9a56e',
          label: 'Construction sites',
        },
        {
          color: '#874545',
          label: 'Land without current use',
        },
        {
          color: '#8cdc00',
          label: 'Green urban areas (Public access)',
        },
        {
          color: '#74b800',
          label: 'Green urban areas (Private access)',
        },
        {
          color: '#5a8f00',
          label: 'Green urban areas (Unknown access conditions)',
        },
        {
          color: '#afd2a5',
          label: 'Sports and leisure facilities',
        },
        {
          color: '#ffffa8',
          label: 'Arable land (annual crops)',
        },
        {
          color: '#f2a64d',
          label: 'Permanent crops',
        },
        {
          color: '#e6e64d',
          label: 'Pastures',
        },
        {
          color: '#ffe64d',
          label: 'Complex and mixed cultivation patterns',
        },
        {
          color: '#008c00',
          label: 'Forests',
        },
        {
          color: '#ccf24d',
          label: 'Herbaceous vegetation associations',
        },
        {
          color: '#ccffcc',
          label: 'Open spaces with little or no vegetation',
        },
        {
          color: '#a6a6ff',
          label: 'Wetlands',
        },
        {
          color: '#80f2e6',
          label: 'Water',
        },
        {
          color: '#ffffff',
          label: 'No data (Clouds and shadows)',
        },
        {
          color: '#000000',
          label: 'No data (Missing imagery)',
        },
      ],
    },
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_UA_STL_2021_VECTOR, layerId: 'CLMS_UA_STL_S2021_V005ha' }],
    title: () => t`Street Tree Layer, 3-yearly, 2021`,
    description: () =>
      t`Provides a separate layer of Urban Atlas 2021 showing contiguous rows or patches of trees covering 500 m² or more and with a Minimum Mapping Width (MMW) of 10 m over \"Artificial surfaces\" (nomenclature class 1) inside each Functional Urban Area (FUA). The dataset is available as vector data.`,
    shortDescription: () => t`Urban Atlas 2021 tree cover ≥500 m²`,
    legend: {
      type: 'discrete',
      items: [
        {
          color: '#75dd00',
          label: 'Street tree layer',
        },
      ],
    },
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_PA_LCU_2021_VECTOR, layerId: 'CLMS_PA-LCU_S2021_V05ha' }],
    title: () => t`Land Cover and Land Use, 3-yearly, 2021`,
    description: () =>
      t`Provides detailed land cover and land use information for 59 thematic classes in selected Natura2000 and Emerald sites for the 2021 reference year. The dataset has a Minimum Mapping Unit (MMU) of 0.5 ha and a Minimum Mapping Width (MMW) of 10 m and is available as vector data.`,
    shortDescription: () => t`PA 2021 LCLU (MMU 0.5 ha)`,
    legend: {
      type: 'discrete',
      items: [
        { color: '#c00000', label: '1110 Urban fabric (predominantly public and private units)' },
        { color: '#cc4df2', label: '1120 Industrial, commercial and military units' },
        { color: '#969696', label: '1210 Road networks and associated land' },
        { color: '#595959', label: '1220 Railways and associated land' },
        { color: '#e6cccc', label: '1230 Port areas and associated land' },
        { color: '#e6cce6', label: '1240 Airports and associated land' },
        { color: '#734d37', label: '1310 Mineral extraction, dump and construction sites' },
        { color: '#874545', label: '1320 Land without current use' },
        { color: '#8cdc00', label: '1400 Green urban, sports and leisure facilities' },
        { color: '#ffffa8', label: '2110 Arable irrigated and non-irrigated land' },
        { color: '#bebe64', label: '2120 Greenhouses' },
        { color: '#e07d00', label: '2210 Vineyards, fruit trees and berry plantations' },
        { color: '#df9f00', label: '2220 Olive groves' },
        { color: '#ffe6a6', label: '2310 Annual crops associated with permanent crops' },
        { color: '#ffe64d', label: '2320 Complex cultivation patterns' },
        {
          color: '#e6cc4d',
          label: '2330 Land principally occupied by agriculture with significant areas of natural vegetation',
        },
        { color: '#edc69f', label: '2340 Agro-forestry' },
        { color: '#96cd00', label: '3110 Natural & semi-natural broadleaved forest' },
        { color: '#82c800', label: '3120 Highly artificial broadleaved plantations' },
        { color: '#007300', label: '3210 Natural & semi natural coniferous forest' },
        { color: '#006400', label: '3220 Highly artificial coniferous plantations' },
        { color: '#41af00', label: '3310 Natural & semi natural mixed forest' },
        { color: '#007d00', label: '3320 Highly artificial mixed plantations' },
        { color: '#a6f200', label: '3400 Transitional woodland and scrub' },
        { color: '#c3f200', label: '3500 Lines of trees and scrub' },
        { color: '#003c00', label: '3600 Damaged forest' },
        { color: '#e6e64d', label: '4100 Managed grassland' },
        { color: '#e0f24d', label: '4211 Semi-natural grassland with woody plants (C.C.D. ≥ 30 %)' },
        { color: '#e0e84d', label: '4212 Semi-natural grassland without woody plants (C.C.D. < 30%)' },
        { color: '#ccf24d', label: '4220 Alpine and sub-alpine natural grassland' },
        { color: '#a6ff80', label: '5100 Heathland and moorland' },
        { color: '#96eb76', label: '5200 Alpine scrub land' },
        { color: '#a6e64d', label: '5300 Sclerophyllous scrubs' },
        { color: '#ccffcc', label: '6100 Sparsely vegetated areas' },
        { color: '#dcf5dc', label: '6210 Beaches and dunes' },
        { color: '#f0f5de', label: '6220 River banks' },
        { color: '#e6dce6', label: '6311 Bare rocks, outcrops, cliffs' },
        { color: '#d2c8d2', label: '6312 Scree' },
        { color: '#b4beb4', label: '6320 Burnt areas (except burnt forest)' },
        { color: '#aaa0aa', label: '6331 Glaciers' },
        { color: '#8c968c', label: '6332 Perpetual snow' },
        { color: '#a6a6ff', label: '7110 Inland marshes' },
        { color: '#4d4dff', label: '7121 Exploited peat bogs' },
        { color: '#646ee6', label: '7122 Unexploited peat bogs' },
        { color: '#91c8f0', label: '7210 Salt marshes' },
        { color: '#64a0c8', label: '7220 Salines' },
        { color: '#a6a6e6', label: '7230 Intertidal flats' },
        { color: '#00ccf0', label: '8110 Natural & semi-natural water courses' },
        { color: '#00ccc8', label: '8120 Highly modified water courses and canals' },
        { color: '#41dceb', label: '8130 Seasonally connected water courses (oxbows)' },
        { color: '#80f2e6', label: '8210 Natural lakes' },
        { color: '#80f5f0', label: '8220 Reservoirs' },
        { color: '#80defa', label: '8230 Aquaculture ponds' },
        { color: '#7dfafa', label: '8240 Standing water bodies of extractive industrial sites' },
        { color: '#00ffa6', label: '8310 Lagoons' },
        { color: '#00ff87', label: '8320 Estuaries' },
        { color: '#00c878', label: '8330 Marine inlets and fjords' },
        { color: '#e6f2ff', label: '8410 Open sea' },
        { color: '#d2e6eb', label: '8420 Coastal waters' },
      ],
    },
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0, layerId: 'DMP' }],
    description: () =>
      t`Dry Matter Productivity is defined as the overall growth rate, or dry biomass increase, of the vegetation. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT1, layerId: 'DMP' }],
    description: () =>
      t`Dry Matter Productivity is defined as the overall growth rate, or dry biomass increase, of the vegetation. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT2, layerId: 'DMP' }],
    description: () =>
      t`Dry Matter Productivity is defined as the overall growth rate, or dry biomass increase, of the vegetation. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT6, layerId: 'DMP' }],
    description: () =>
      t`Dry Matter Productivity is defined as the overall growth rate, or dry biomass increase, of the vegetation. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0, layerId: 'GPP' }],
    description: () =>
      t`GPP is defined as the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT1, layerId: 'GPP' }],
    description: () =>
      t`GPP is defined as the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT2, layerId: 'GPP' }],
    description: () =>
      t`GPP is defined as the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT6, layerId: 'GPP' }],
    description: () =>
      t`GPP is defined as the total amount of carbon compounds produced by photosynthesis of plants in an ecosystem in a given period of time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0, layerId: 'NPP' }],
    description: () =>
      t`NPP is defined as the net amount of biomass, or carbon, produced by plants per unit area and time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT1, layerId: 'NPP' }],
    description: () =>
      t`NPP is defined as the net amount of biomass, or carbon, produced by plants per unit area and time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT2, layerId: 'NPP' }],
    description: () =>
      t`NPP is defined as the net amount of biomass, or carbon, produced by plants per unit area and time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT6, layerId: 'NPP' }],
    description: () =>
      t`NPP is defined as the net amount of biomass, or carbon, produced by plants per unit area and time, expressed in gC/m²/day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT0, layerId: 'GDMP' }],
    description: () =>
      t`GDMP represents the total amount of dry matter produced by land plants per unit time through photosynthesis. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT1, layerId: 'GDMP' }],
    description: () =>
      t`GDMP represents the total amount of dry matter produced by land plants per unit time through photosynthesis. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT2, layerId: 'GDMP' }],
    description: () =>
      t`GDMP represents the total amount of dry matter produced by land plants per unit time through photosynthesis. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT6, layerId: 'GDMP' }],
    description: () =>
      t`GDMP represents the total amount of dry matter produced by land plants per unit time through photosynthesis. It is expressed in kg of Dry Matter per hectare and per day (kg DM/ha/day).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_UA_BUILDING_HEIGHT_EUROPE_10M_3YEARLY_V1_2021,
        layerId: 'UA BBH 3-yearly 2021',
      },
    ],
    description: () =>
      t`Urban Atlas Building Block Height 2021 is a 10 m high resolution raster layer containing height information generated for selected cities and urban areas as part of the Urban atlas suite of products.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS.FLP,
      },
    ],
    description: () =>
      t`Provides at pan-European level a classification of the presence of fallow land over annual cropland area at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS.FLPCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for fallow land presence.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS.CPBSA,
      },
    ],
    description: () =>
      t`Provides at pan-European level the duration of the bare soil period after the harvest of the main annual crop at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS.CPBSACL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for bare soil after.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS.CPFLD,
      },
    ],
    description: () =>
      t`Provides at pan-European level the duration of the fallow land period over a five-year period at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS.CPFLDCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for fallow land duration.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_LAYER_IDS.CPBSB,
      },
    ],
    description: () =>
      t`Provides at pan-European level the duration of the bare soil period before the start of the main growing season at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1_LAYER_IDS.CPBSBCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for bare soil before.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_DLTC_EUROPE_20M_3YEARLY_V1, layerId: 'Dominant Leaf Type Change' },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 20 m information on the changes in five thematic classes (new broadleaved cover / new coniferous cover / loss of broadleaved cover / loss of coniferous cover / unchanged areas with tree cover).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_DLT_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS.DLT,
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m information on the dominant leaf type (broadleaved or coniferous).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_DLT_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS.DLTCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for dominant leaf type.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS.CTY,
      },
    ],
    description: () =>
      t`Provides at pan-European level a classification of cropland into one of the 19 crop type classes at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS.CTYCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for crop types.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS.CPMCD,
      },
    ],
    description: () =>
      t`Provides at pan-European level the duration of the main growing season at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS.CPMCDCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for main crop duration.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS.TCPC,
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 20 m information on tree cover extend changes in three thematic classes (new tree cover / loss of tree cover / unchanged areas with tree cover).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS.TCPCCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for tree cover presence change.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS.GRAC,
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 20 m information on changes in grassland vegetation cover.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS.GRACCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for grassland change.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1,
        layerId: 'Forest Type over 3 years',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m a forest classification with 3 thematic classes (all non-forest areas / broadleaved forest / coniferous forest).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRA,
      },
    ],
    description: () =>
      t`Classification of grassland / non-grassland. Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification with two thematic classes (grassland / non-grassland).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRACL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for grassland classification.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS.TCD,
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m the level of tree cover density in a range from 0% to 100%.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS.TCDCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for tree cover density.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1,
        layerId: 'Ploughing indicator',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m an indication on the number of years since a ploughing event for each pixel in the herbaceous cover. This dataset is auxiliary and is used in production of the Grassland status products to distinguish between temporary and permanent grasslands.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRAME,
      },
    ],
    description: () =>
      t`Count of grassland mowing events. Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the number of grassland mowing events (GRAME) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRAMECL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for grassland mowing events.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_TYPES_EUROPE_10M_YEARLY_V1,
        layerId: 'Secondary Crops Type',
      },
    ],
    description: () =>
      t`Provides at pan-European level the type (4 categories) of the secondary crop season at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1,
        layerId: 'Grassland Mowing Dates 1st event',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1,
        layerId: 'Grassland Mowing Dates 2nd event',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1,
        layerId: 'Grassland Mowing Dates 3rd event',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1,
        layerId: 'Grassland Mowing Dates 4th event',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification containing respectively the grassland mowing dates (GRAMD) within the detected temporal and permanent grassland (Herbaceous cover Layer) at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_TYPES_EUROPE_10M_YEARLY_V1,
        layerId: 'Cropping Seasons Types over 3 years',
      },
    ],
    description: () =>
      t`Provides at pan-European level the annual crop type diversity over a three-year period at a spatial resolution of 10 m and a MMU of 0.25 ha. `,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_HERBACEOUS_COVER_EUROPE_10M_YEARLY_V1,
        layerId: 'Herbaceous cover',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 10 m a basic land cover classification with two thematic classes (herbaceous / non-herbaceous).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_EUROPE_10M_YEARLY_V1,
        layerId: 'Cropping Seasons Yearly',
      },
    ],
    description: () =>
      t`Provides at pan-European level the number (max 2) of growing seasons (main and secondary) within a calendar year at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3, layerId: 'LST Synthesis Median' }],
    description: () =>
      t`Median of Land Surface Temperature observed during the 10-days period, regardless the time of the day. Expressed in Kelvin.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3, layerId: 'LST TCI' }],
    description: () =>
      t`Thermal Condition Index for the compositing period, estimated using LST observations around local solar noon.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3,
        layerId: 'Fraction of valid observations',
      },
    ],
    description: () =>
      t`Fraction of valid observations as used to calculate the minimum, median and maximum temperature values, regardless the time of the day.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_DAILY_CYCLE_GLOBAL_3KM_10DAILY_V3, layerId: 'MIN' }],
    description: () =>
      t`Minimum of Land Surface Temperature observed during the 10-days period, per hour. Expressed in Kelvin.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_DAILY_CYCLE_GLOBAL_3KM_10DAILY_V3, layerId: 'MEDIAN' }],
    description: () =>
      t`Median of Land Surface Temperature observed during the 10-days period, per hour. Expressed in Kelvin.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_DAILY_CYCLE_GLOBAL_3KM_10DAILY_V3, layerId: 'MAX' }],
    description: () =>
      t`Maximum of Land Surface Temperature observed during the 10-days period, per hour. Expressed in Kelvin.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_LST_DAILY_CYCLE_GLOBAL_3KM_10DAILY_V3, layerId: 'FOBS' }],
    description: () =>
      t`Fraction of valid observations as used to calculate the minimum, median and maximum temperature values, per hour.`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_CPSCE_10M_YEARLY_V1, layerId: 'Secondary Crop Emergence' }],
    description: () =>
      t`Provides at pan-European level the emergence date of the secondary crop season at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_FOREST_ADDITIONAL_SUPPORT_LAYER_EUROPE_10M_3YEARLY_V1,
        layerId: 'FADSL',
      },
    ],
    description: () =>
      t`Provides auxiliary information in the spatial resolution of 10 m on the trees in agricultural use and urban context, used for production of the Forest Type dataset for the 2021 reference year. Data is sourced from Corine Land Cover and High Resolution Layer Imperviousness.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPSCD,
      },
    ],
    description: () =>
      t`Provides at pan-European level the duration of the secondary crop season at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPSCDCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for secondary crops duration.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_WSI_CLOUD_CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1, layerId: 'CC' },
    ],
    description: () =>
      t`Classification of the Sentinel-2 image using the MAJA cloud screening and atmospheric correction software, developed by CNES and CESBIO with contributions from DLR. Cloud detection is performed at a spatial resolution of 120 m.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_WSI_CLOUD_CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1, layerId: 'CC-QA' },
    ],
    description: () =>
      t`Quality layer providing basic assessment of the cloud and cloud shadow classification layer.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_WSI_CLOUD_CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1, layerId: 'QAFLAGS' },
    ],
    description: () =>
      t`Bitmask layer with pixel quality flags. The default visualisation highlights pixels where clouds have been detected using a single-scene, threshold-based approach. These correspond to pixels where bit 0 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
        layerId: '1_FSCOG',
      },
    ],
    description: () =>
      t`Fraction of the surface covered by snow (ranging from 0% to 100%). In the presence of tree cover, estimate of the fraction of snow under the canopy. The dataset has also the following classes: cloud or cloud shadow (205), inland water (210), and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
        layerId: '2_FSCOGQA',
      },
    ],
    description: () => t`Quality layer providing basic assessment of the on-ground snow fraction layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
        layerId: '3_FSCTOC',
      },
    ],
    description: () =>
      t`Fraction of the surface covered by snow as seen above the top of the canopy, i.e. visible from space (ranging from 0% to 100%). The dataset has also the following classes: cloud or cloud shadow (205), inland water (210), and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
        layerId: '4_FSCTOCQA',
      },
    ],
    description: () => t`Quality layer providing basic assessment of the Top-of-canopy snow fraction layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
        layerId: '5_QAFLAGS',
      },
    ],
    description: () =>
      t`Bitmask layer with pixel quality flags. The default visualisation displays whether the pixel is located in the hillshade. These correspond to pixels where bit 0 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
        layerId: '6_CLD',
      },
    ],
    description: () =>
      t`Bitmask layer defining cloud and cloud-shadow masks derived from the input MAJA Sentinel-2 Level-2A product. The default visualisation displays all clouds except the thinnest ones, as well as all cloud shadows. These correspond to pixels where bit 0 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
        layerId: '7_NDSI',
      },
    ],
    description: () =>
      t`Values of the spectral index Normalized Difference Snow Index for snow-covered-pixels (ranging from 0% to 100%). The index is derived from the input MAJA Sentinel-2 level 2A product. The dataset has also the following classes: cloud or cloud shadow (205), inland water (210), and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SAR_WET_SNOW_EUROPE_UTM_60M_DAILY_V2,
        layerId: 'wsm',
      },
    ],
    description: () =>
      t`Wet Snow classification performed in high Mountains areas as described in the documentation. The possible values are wet snow (110), and Dry snow or snow-free or patchy snow (125). The dataset is also masked with the following classes: radar Shadow, layover, or foreshortening (200), water (210), forest (220), urban areas (230), non-mountain areas (240) and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SAR_WET_SNOW_EUROPE_UTM_60M_DAILY_V2,
        layerId: 'wsmqa',
      },
    ],
    description: () => t`Quality layer providing basic assessment of the wet snow classification layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WET_DRY_SNOW_EUROPE_UTM_60M_DAILY_V2,
        layerId: 'ssc',
      },
    ],
    description: () =>
      t`Snow State Classification (SSC) within the Sentinel-2 snow cover map derived from the CLMS FSC product - top-of canopy FSC layer (FSCTOC). It provides binary discrimination of wet (110) and dry (115) snow and identifies patchy snow or snow-free areas (120). The dataset has also the following classes: radar shadow, layover, foreshortening (200), shadow, and clouds and cloud shadow (205) from the aggregated FSCTOC layer, water (210), forest (220), urban areas (230), and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WET_DRY_SNOW_EUROPE_UTM_60M_DAILY_V2,
        layerId: 'sscqa',
      },
    ],
    description: () => t`Quality layer providing basic assessment of the wet snow state classification.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_GAP_FILLED_FRACTIONAL_SNOW_COVER_EUROPE_UTM_60M_DAILY_V1,
        layerId: 'GF',
      },
    ],
    description: () =>
      t`Fraction of the surface covered by snow (ranging from 0% to 100%). The dataset has also the following classes: cloud or cloud shadow (205), inland water (210), and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_GAP_FILLED_FRACTIONAL_SNOW_COVER_EUROPE_UTM_60M_DAILY_V1,
        layerId: 'GFQA',
      },
    ],
    description: () =>
      t`Quality layer providing basic assessment of the snow fraction GF layer. For pixels with a QAFLAGS bit 7 value of 0, the data quality refers to the Sentinel-2 optical snow data quality. For pixels with a QAFLAGS bit 7 value of 1, the data quality refers to the Sentinel-1 SAR wet snow data quality.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_GAP_FILLED_FRACTIONAL_SNOW_COVER_EUROPE_UTM_60M_DAILY_V1,
        layerId: 'QAFLAGS',
      },
    ],
    description: () =>
      t`Bitmask layer with pixel quality flags. The default visualisation displays the sensor type of the satellite data (optical=0 in blue, radar=1 in pink). These correspond to pixels where bit 7 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '1_SCD',
      },
    ],
    description: () => t`Number of days of snow cover over the hydrological year.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '2_SCO',
      },
    ],
    description: () =>
      t`Snow cover onset date, expressed as the number of days from the beginning of the hydrological year (1st September = day 0). Note that SCO is not given when the snow cover duration SCD is less than 60 days.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '3_SCM',
      },
    ],
    description: () =>
      t`Snow cover melt out date, expressed as the number of days from the beginning of the hydrological year (1st September = day 0). Note that SCM is not given when the snow cover duration SCD is less than 60 days.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '4_NOBS',
      },
    ],
    description: () =>
      t`Number of days with clear sky observations used in the interpolation of the snow cover time series within the hydrological year.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '5_QAFLAGS',
      },
    ],
    description: () =>
      t`Bitmask layer with pixel quality flags. The default visualisation displays areas where the snow cover duration is less than 60 days. These correspond to pixels where bit 4 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '6_SCD-QA',
      },
    ],
    description: () => t`Quality layer providing a basic assessment of the snow cover duration layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '7_SCO-QA',
      },
    ],
    description: () =>
      t`Number of days between the estimated snow onset date and the closest snow observation date.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
        layerId: '8_SCM-QA',
      },
    ],
    description: () =>
      t`Number of days between the estimated snow melt out date and the closest snow observation date.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '1_SCD',
      },
    ],
    description: () => t`Number of days of snow cover over the hydrological year.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '2_SCO',
      },
    ],
    description: () =>
      t`Snow cover onset date, expressed as the number of days from the beginning of the hydrological year (1st September = day 0). Note that SCO is not given when the snow cover duration SCD is less than 60 days.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '3_SCM',
      },
    ],
    description: () =>
      t`Snow cover melt out date, expressed as the number of days from the beginning of the hydrological year (1st September = day 0). Note that SCM is not given when the snow cover duration SCD is less than 60 days.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '4_NCSO',
      },
    ],
    description: () =>
      t`Number of days with clear sky observations used in the interpolation of the snow cover time series within the hydrological year.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '5_NWSO',
      },
    ],
    description: () =>
      t`Number of days with Sentinel-1-based wet snow observations used in the interpolation of the snow cover time series within the hydrological year (used where Sentinel-2-based observations have gaps).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '6_QAFLAGS',
      },
    ],
    description: () =>
      t`Bitmask layer with pixel quality flags. The default visualisation displays the areas where wet snow detection is performed (high elevation, non-forested, non-urban, non-water areas). These correspond to pixels where bit 7 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '7_SCD-QA',
      },
    ],
    description: () => t`Quality layer providing a basic assessment of the snow cover duration layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '8_SCO-QA',
      },
    ],
    description: () =>
      t`Number of days between the estimated snow onset date and the closest snow observation date.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
        layerId: '9_SCM-QA',
      },
    ],
    description: () =>
      t`Number of days between the estimated snow melt out date and the closest snow observation date.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_BROADLEAVED_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
        layerId: 'Broadleaved Cover Density',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 100m information on the broadleaved cover density.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_CONIFEROUS_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
        layerId: 'coniferous_cover_density',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 100 m information on the coniferous cover density.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_100M_3YEARLY_V1,
        layerId: 'forest_type_over_3years',
      },
    ],
    description: () =>
      t`Provides at a pan-European level the Forest Type estimation at 100 meter spatial resolution.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1,
        layerId: 'Grassland',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 100 m the percentage of grassland coverage within each 100 m cell.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
        layerId: 'tree_cover_density',
      },
    ],
    description: () =>
      t`Provides at pan-European level in the spatial resolution of 100 m the level of tree cover density in a range from 0% to 100%.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCH,
      },
    ],
    description: () =>
      t`Provides at pan-European level the harvest date of the main growing season at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCHCL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for main crop harvest.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_COVER_DURATION_EUROPE_UTM_10M_YEARLY_V1,
        layerId: 'wcd',
      },
    ],
    description: () => t`Water presence frequency in a hydrological year (in days).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
        layerId: '0_WL',
      },
    ],
    description: () =>
      t`Classified layer, differentiating the classes of permanent water (1), temporary water (2), and dry areas (0). The dataset can also have the following values: cloud or cloud shadow (205), sea water (253), or no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
        layerId: '1_WPI',
      },
    ],
    description: () =>
      t`Occurrence of water areas throughout the entire observation period (between 0 and 100).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
        layerId: '2_WCL',
      },
    ],
    description: () =>
      t`Quality layer providing an assessment of the water layer (WL) quality (between 0 and 100).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
        layerId: 'icd',
      },
    ],
    description: () => t`Number of days of ice cover on water during the hydrological year.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_COVER_DURATION_EUROPE_UTM_10M_YEARLY_V1,
        layerId: 'wcd_qa',
      },
    ],
    description: () => t`Quality layer providing a basic assessment of the water cover duration layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
        layerId: 'icd_qa',
      },
    ],
    description: () => t`Quality layer providing a basic assessment of the ice cover duration layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
        layerId: 'nobs1',
      },
    ],
    description: () =>
      t`Number of days with Sentinel-1 based observations used in the interpolation of the ice cover time series within the hydrological year.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
        layerId: 'nobs2',
      },
    ],
    description: () =>
      t`Number of days with Sentinel-2 based observations used in the interpolation of the ice cover time series within the hydrological year.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1,
        layerId: '1_WIC',
      },
    ],
    description: () =>
      t`Water and ice cover classification from Sentinel-1 imagery within water bodies defined by the input water mask. Classes include open water (1), snow-covered or snow-free ice (100), radar limitations such as shadow, layover, or foreshortening (200), and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCE,
      },
    ],
    description: () =>
      t`Provides at pan-European level the emergence date of the main growing season at a spatial resolution of 10 m and a MMU of 0.25 ha.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1,
        layerId: '2_WIC-QA',
      },
    ],
    description: () => t`Quality layer providing basic assessment of the Water/Ice Cover layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1,
        layerId: '3_QAFLAGS',
      },
    ],
    description: () =>
      t`The default visualisation highlights inland water surfaces over which the water/ice classification is performed; these correspond to pixels where bit 15 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
        layerId: '1_WIC',
      },
    ],
    description: () =>
      t`Extent of open-water and ice across the continent derived from Sentinel-2 optical imagery. A water mask is applied to distinguish snow on ice-covered water bodies from snow on land. The primary classes are open water (1), snow-covered or snow-free ice (100), and other features (254), which include land, vegetation, salt seas, and other surface types. The dataset has also the following classes for areas where water/ice classification cannot be determined from Sentinel-2 optical imagery: cloud or cloud shadow (205), and no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
        layerId: '2_WIC-QA',
      },
    ],
    description: () => t`Quality layer providing basic assessment of the Water/Ice Cover layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
        layerId: '3_QAFLAGS',
      },
    ],
    description: () =>
      t`The default visualisation indicates whether a pixel is located in the hillshade; these correspond to pixels where bit 0 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
        layerId: '4_PRB',
      },
    ],
    description: () =>
      t`Confidence level of the Random Forest classifier for the class assigned in the WIC layer (0-100%).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1,
        layerId: '1_WIC',
      },
    ],
    description: () =>
      t`Water and ice cover classification from Sentinel-2 (optical) or Sentinel-1 (radar) imagery within water bodies defined by the input water mask. The primary classes are open water (1), snow-covered or snow-free ice (100), and other features (254), which include land, vegetation, salt seas, and other surface types. When classification is not possible, specific values indicate radar-related limitations (shadow, layover, foreshortening - 200), cloud or cloud shadow in optical images (205), or no data (255).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1,
        layerId: '2_WIC-QA',
      },
    ],
    description: () => t`Quality layer providing basic assessment of the Water/Ice Cover layer.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1,
        layerId: '3_QAFLAGS',
      },
    ],
    description: () =>
      t`Bitmask layer with pixel quality flags. The default visualisation displays the satellite sensor type used for the classification (optical=0 in blue, radar=1 in pink). These correspond to pixels where bit 9 is activated. Additional information can also be visualised by selecting other bits. More details are available in the </> Custom option.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1,
        layerId: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCECL,
      },
    ],
    description: () => t`Confidence layer - a quality indicator for main crop emergence.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_CLCPLUS_LULUCF_INSTANCE_EUROPE_100M_YEARLY_V1,
        layerId: 'lulucf_instance',
      },
    ],
    description: () =>
      t`Provides an annually updated, pan-European spatially consistent and seamless geospatial proxy for the 6 main land use categories (and some sub-categories) as reported for the LULUCF regulation (Land Use, Land Use Change and Forestry) by the countries. Each pixel is corresponding to the 6 main LULUCF land use categories but including sub-categories the product has 27 classes. The dataset is available as a 100 m raster.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
        layerId: 'TRUE-COLOR-CLOUDLESS',
      },
    ],
    description: () =>
      t`# True Color\n\nThis True color script uses the visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a natural colored product, that is a good representation of the Earth as humans would see it naturally. For Sentinel-2 L2A Quarterly Cloudless Mosaic, contrast enhancement with highlight compression and saturation enhancement were applied for better visualisation.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel2-quarterly-cloudless-mosaic/true-color/).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
        layerId: 'FALSE-COLOR-CLOUDLESS',
      },
    ],
    description: () =>
      t`# False Color\n\nA false color composite uses at least one non-visible wavelength to image Earth. The false color composite using near infrared, red and green bands is very popular (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). The false color composite is most commonly used to assess plant density and health, since plants reflect near infrared and green light, while they absorb red. Cities and exposed ground are grey or tan, and water appears blue or black. For Sentinel-2 L2A Quarterly Cloudless Mosaic, the HighlightCompressVisualizer is applied for better visualisation.\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel2-quarterly-cloudless-mosaic/false-color/).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
        layerId: 'NDVI',
      },
    ],
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1 to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1). For Sentinel-2, the NDVI is calculated using NIR band B08 and red band B04: NDVI = (B08 - B04) / (B08 + B04).\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel2-quarterly-cloudless-mosaic/ndvi/).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_QUARTERLY_CLOUDLESS_MOSAIC,
        layerId: 'NDWI',
      },
    ],
    description: () =>
      t`# Normalized Difference Water Index (NDWI)\n\nThe normalized difference water index is most appropriate for water body mapping. It uses green and near infrared bands to highlight water bodies, as water strongly absorbs light in the visible to infrared spectrum. Values of water bodies are larger than 0.5. Vegetation has smaller values. Built-up features have positive values between zero and 0.2. The index is sensitive to built-up land and can result in over-estimation of water bodies. For Sentinel-2, the NDWI is calculated using green band B03 and NIR band B08: NDWI = (B03 - B08) / (B03 + B08).\n\n\n\nMore info [here](https://custom-scripts.sentinel-hub.com/sentinel2-quarterly-cloudless-mosaic/ndwi/).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_ANNUAL_CLOUDLESS_MOSAIC,
        layerId: 'TRUE-COLOR-CLOUDLESS',
      },
    ],
    description: () =>
      t`# True Color\n\nThis True color script uses the visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a natural colored product, that is a good representation of the Earth as humans would see it naturally.\n\n\n\nMore info [here](https://remotesensing.vito.be/news/simplify-your-processing-worldcover-annual-composites).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_ANNUAL_CLOUDLESS_MOSAIC,
        layerId: 'FALSE-COLOR-CLOUDLESS',
      },
    ],
    description: () =>
      t`# False Color\n\nA false color composite uses at least one non-visible wavelength to image Earth. The false color composite using near infrared, red and green bands is very popular (a band is a region of the electromagnetic spectrum; a satellite sensor can image Earth in different bands). The false color composite is most commonly used to assess plant density and health, since plants reflect near infrared and green light, while they absorb red. Cities and exposed ground are grey or tan, and water appears blue or black.\n\n\n\nMore info [here](https://remotesensing.vito.be/news/simplify-your-processing-worldcover-annual-composites).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_ANNUAL_CLOUDLESS_MOSAIC,
        layerId: 'NDVI',
      },
    ],
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1 to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1). For Sentinel-2, the NDVI is calculated using NIR band B08 and red band B04: NDVI = (B08 - B04) / (B08 + B04).\n\n\n\nMore info [here](https://remotesensing.vito.be/news/simplify-your-processing-worldcover-annual-composites).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_WORLDCOVER_ANNUAL_CLOUDLESS_MOSAIC,
        layerId: 'NDWI',
      },
    ],
    description: () =>
      t`# Normalized Difference Water Index (NDWI)\n\nThe normalized difference water index is most appropriate for water body mapping. It uses green and near infrared bands to highlight water bodies, as water strongly absorbs light in the visible to infrared spectrum. Values of water bodies are larger than 0.5. Vegetation has smaller values. Built-up features have positive values between zero and 0.2. The index is sensitive to built-up land and can result in over-estimation of water bodies. For Sentinel-2, the NDWI is calculated using green band B03 and NIR band B08: NDWI = (B03 - B08) / (B03 + B08).\n\n\n\nMore info [here](https://remotesensing.vito.be/news/simplify-your-processing-worldcover-annual-composites).`,
  },
  {
    match: [
      {
        datasourceId: S3SYNERGY_L2_SYN,
        layerId: 'TRUE-COLOR',
      },
    ],
    description: () =>
      t`# True Color\n\nThis True color composite uses the visible light bands red, green and blue in the corresponding red, green and blue color channels, resulting in a natural colored product that is a good representation of the Earth as humans would see it naturally. The visualization is based on atmospherically corrected surface reflectances from the Sentinel-3 SYNERGY SY_2_SYN product, which combines data from the OLCI and SLSTR instruments at 300 m resolution.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/synergy-products).`,
  },
  {
    match: [
      {
        datasourceId: S3SYNERGY_L2_SYN,
        layerId: 'FALSE-COLOR',
      },
    ],
    description: () =>
      t`# False Color\n\nA false color composite uses at least one non-visible wavelength to image Earth. The false color composite using near infrared, red and green bands is most commonly used to assess plant density and health, since plants reflect near infrared and green light, while they absorb red. Cities and exposed ground are grey or tan, and water appears blue or black. The visualization is based on atmospherically corrected surface reflectances from the Sentinel-3 SYNERGY SY_2_SYN product, which combines data from the OLCI and SLSTR instruments at 300 m resolution.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/synergy-products).`,
  },
  {
    match: [
      {
        datasourceId: S3SYNERGY_L2_SYN,
        layerId: 'S6',
      },
    ],
    legend: GRAYSCALE_0_1_LEGEND,
    description: () =>
      t`# S6 (2.25 µm SWIR)\n\nThe Sentinel-3 SYNERGY SY_2_SYN product combines data from the OLCI and SLSTR instruments to provide atmospherically corrected surface reflectances over land at 300 m resolution. The S6 band is the SLSTR shortwave infrared channel centered at 2250 nm and is available in both nadir and oblique views. It contributes to aerosol retrieval and surface directional reflectance, and is useful for distinguishing vegetation, bare soil, snow, ice, and minerals.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/synergy-products#SYNERGYProducts-ResolutionS3-Synergy-Products-PD-Resolution).`,
  },
  {
    match: [
      {
        datasourceId: S3SYNERGY_L2_VG1,
        layerId: 'NDVI_VG1',
      },
    ],
    legend: NDVI_LEGEND,
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1 to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1). The Sentinel-3 SYNERGY VG1 product provides a daily synthesis of Top of Canopy (TOC) surface reflectance at 1 km resolution, with NDVI derived from the NIR channel B3 (~835 nm) and red channel B2 (~645 nm) using maximum NDVI compositing.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/synergy-products#SYNERGYProducts-L2VG1andV10ProductsS3-Synergy-Products-L2-VG1-and-V10-Products).`,
  },
  {
    match: [
      {
        datasourceId: S3SYNERGY_L2_VG1,
        layerId: 'TOA_NDVI_VG1',
      },
    ],
    legend: NDVI_LEGEND,
    description: () =>
      t`# Top of Atmosphere NDVI (TOA NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1 to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1). Unlike the TOC NDVI, the TOA NDVI is computed from Top of Atmosphere reflectances before atmospheric correction. The Sentinel-3 SYNERGY VG1 product provides a daily synthesis at 1 km resolution using maximum NDVI compositing.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/synergy-products#SYNERGYProducts-L2VG1andV10ProductsS3-Synergy-Products-L2-VG1-and-V10-Products).`,
  },
  {
    match: [
      {
        datasourceId: S3SYNERGY_L2_V10,
        layerId: 'NDVI_V10',
      },
    ],
    legend: NDVI_LEGEND,
    description: () =>
      t`# Normalized Difference Vegetation Index (NDVI)\n\nThe normalized difference vegetation index is a simple, but effective index for quantifying green vegetation. It is a measure of the state of vegetation health based on how plants reflect light at certain wavelengths. The value range of the NDVI is -1 to 1. Negative values of NDVI (values approaching -1) correspond to water. Values close to zero (-0.1 to 0.1) generally correspond to barren areas of rock, sand, or snow. Low, positive values represent shrub and grassland (approximately 0.2 to 0.4), while high values indicate temperate and tropical rainforests (values approaching 1). The Sentinel-3 SYNERGY V10 product provides a 10-day synthesis of Top of Canopy (TOC) surface reflectance at 1 km resolution, with NDVI derived from the NIR channel B3 (~835 nm) and red channel B2 (~645 nm) using maximum NDVI compositing.\n\n\n\nMore info [here](https://sentiwiki.copernicus.eu/web/synergy-products#SYNERGYProducts-L2VG1andV10ProductsS3-Synergy-Products-L2-VG1-and-V10-Products).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SSM_1KM_DAILY_V2, layerId: 'ssm' }],
    description: () =>
      t`Surface Soil Moisture of the top 5 cm of soil, expressed as a degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '0_SWI-T2' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=2 days, expressed as degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '1_SWI-T5' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=5 days, expressed as degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '2_SWI-T10' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=10 days, expressed as degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '3_SWI-T15' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=15 days, expressed as degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '4_SWI-T20' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=20 days, expressed as degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '5_SWI-T40' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=40 days, expressed as degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '6_SWI-T60' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=60 days, expressed as degree of saturation (%).`,
  },
  {
    match: [{ datasourceId: COPERNICUS_CLMS_SWI_1KM_DAILY_V3, layerId: '7_SWI-T100' }],
    description: () =>
      t`Soil Water Index with characteristic time length T=100 days, expressed as degree of saturation (%).`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1,
        layerId: 'ppi_seasonal_trajectories',
      },
    ],
    description: () =>
      t`Provides a filtered time series of Plant Phenology Index, with regular 10-day time step. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      {
        datasourceId: COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1,
        layerId: 'seasonal_trajectories_qflag',
      },
    ],
    description: () =>
      t`Indicates the quality of the Plant Phenology Index seasonal trajectory computation, in the form of a confidence level. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_ampl' },
    ],
    description: () =>
      t`Provides the difference between the maximum and minimum Plant Phenology Index values reached during the season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_ampl' },
    ],
    description: () =>
      t`Provides the difference between the maximum and minimum Plant Phenology Index values reached during the season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_EOSD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'eosd_season_1' },
    ],
    description: () =>
      t`Provides the date when the vegetation growing season ends in the time profile of the Plant Phenology Index. The end-of-season occurs, by definition, when the Plant Phenology Index value reaches 15% of the season amplitude during the green-down period. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_EOSD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'eosd_season_2' },
    ],
    description: () =>
      t`Provides the date when the vegetation growing season ends in the time profile of the Plant Phenology Index. The end-of-season occurs, by definition, when the Plant Phenology Index value reaches 15% of the season amplitude during the green-down period. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_EOSV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_eosv' },
    ],
    description: () =>
      t`Provides the value of the Plant Phenology Index at the end of the vegetation growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_EOSV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_eosv' },
    ],
    description: () =>
      t`Provides the value of the Plant Phenology Index at the end of the vegetation growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_LENGTH_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_sl' },
    ],
    description: () =>
      t`Provides the number of days between the start and end dates of the vegetation growing season in the time profile of the Plant Phenology Index. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_LENGTH_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_sl' },
    ],
    description: () =>
      t`Provides the number of days between the start and end dates of the vegetation growing season in the time profile of the Plant Phenology Index. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_LSLOPE_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_lslope' },
    ],
    description: () =>
      t`Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season starts. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_LSLOPE_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_lslope' },
    ],
    description: () =>
      t`Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season starts. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_MAXD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_maxd' },
    ],
    description: () =>
      t`Provides the date in the vegetation growing season when the maximum Plant Phenology Index value is reached. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_MAXD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_maxd' },
    ],
    description: () =>
      t`Provides the date in the vegetation growing season when the maximum Plant Phenology Index value is reached. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_MAXV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_maxv' },
    ],
    description: () =>
      t`Provides the maximum (peak) value that the Plant Phenology Index reaches during the vegetation growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_MAXV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_maxv' },
    ],
    description: () =>
      t`Provides the maximum (peak) value that the Plant Phenology Index reaches during the vegetation growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_MINV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_minv' },
    ],
    description: () =>
      t`Provides the average Plant Phenology Index value of the minima before the growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_MINV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_minv' },
    ],
    description: () =>
      t`Provides the average Plant Phenology Index value of the minima before the growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_QFLAG_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_qflag' },
    ],
    description: () =>
      t`Indicates the quality of the pan-European Vegetation Phenology and Productivity Parameters, in the form of a confidence level. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_QFLAG_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_qflag' },
    ],
    description: () =>
      t`Indicates the quality of the pan-European Vegetation Phenology and Productivity Parameters, in the form of a confidence level. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_RSLOPE_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_rslope' },
    ],
    description: () =>
      t`Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season ends. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_RSLOPE_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_rslope' },
    ],
    description: () =>
      t`Provides the rate of change in the values of the Plant Phenology Index at the day when the vegetation growing season ends. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_SOSD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_sosd' },
    ],
    description: () =>
      t`Marks the date when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_SOSD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_sosd' },
    ],
    description: () =>
      t`Marks the date when the vegetation growing season starts in the time profile of the Plant Phenology Index. The start-of-season occurs, by definition, when the Plant Phenology Index value reaches 25% of the season amplitude during the green-up period. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_SOSV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_sosv' },
    ],
    description: () =>
      t`Provides the value of the Plant Phenology Index at the start of the vegetation growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_SOSV_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_sosv' },
    ],
    description: () =>
      t`Provides the value of the Plant Phenology Index at the start of the vegetation growing season. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_SPROD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_sprod' },
    ],
    description: () =>
      t`The growing season integral that is computed as the sum of all daily Plant Phenology Index values between the dates of the season start and end, minus their base level value. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_SPROD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_sprod' },
    ],
    description: () =>
      t`The growing season integral that is computed as the sum of all daily Plant Phenology Index values between the dates of the season start and end, minus their base level value. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_1_tprod' },
    ],
    description: () =>
      t`The growing season integral computed as the sum of all daily Plant Phenology Index values between the dates of the season start and end. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
  {
    match: [
      { datasourceId: COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1, layerId: 'season_2_tprod' },
    ],
    description: () =>
      t`The growing season integral computed as the sum of all daily Plant Phenology Index values between the dates of the season start and end. The data at pan-European level are updated in the first quarter of each year. The data are available at 10 m x 10 m spatial resolution with the temporal extent from 2017 to present.`,
  },
];
