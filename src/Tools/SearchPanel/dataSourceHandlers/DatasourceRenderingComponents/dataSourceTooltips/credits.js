import { DATASOURCES } from '../../../../../const';
import { S3OLCIL2_WATER } from '../../dataSourceConstants';
import {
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
  COPERNICUS_CLMS_BURNT_AREA_DAILY_V4,
  COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4,
  COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1,
  CDAS_L8_L9_LOTL1,
  COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1,
  COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1,
  COPERNICUS_CLMS_NDVI_300M_10DAILY_V3,
  CDAS_LANDSAT_MOSAIC,
  COPERNICUS_CLMS_LSWT_NRT_GLOBAL_1KM_10DAILY_V1,
  COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1,
  COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1,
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
  COPERNICUS_CLMS_UA_LCU_2018_VECTOR,
  COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR,
  COPERNICUS_CLMS_UA_LCU_2021_VECTOR,
  COPERNICUS_CLMS_UA_STL_2021_VECTOR,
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
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_SECONDARY_CROP_TYPES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_TYPES_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_HERBACEOUS_COVER_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_EUROPE_10M_YEARLY_V1,
  COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3,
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
  COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
  COPERNICUS_CLMS_SWI_1KM_DAILY_V3,
  COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1,
  COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1,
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
} from '../../dataSourceConstants';
import logoCopernicus from './images/logo-tooltips-copernicus.png';

const copernicus = {
  link: 'http://copernicus.eu/main/sentinels',
  logo: logoCopernicus,
  title: 'Copernicus',
};

export const credits = {
  [DATASOURCES.S1]: [copernicus],
  [DATASOURCES.S2_CDAS]: [copernicus],
  [DATASOURCES.S3_CDAS]: [copernicus],
  [S3OLCIL2_WATER]: [{ title: 'EUMETSAT', link: 'https://www.eumetsat.int/sentinel-3' }],
  [DATASOURCES.S5_CDAS]: [copernicus],
  [CDAS_L8_L9_LOTL1]: [
    {
      title: 'USGS - L8',
      link: 'https://www.usgs.gov/landsat-missions/landsat-8',
    },
  ],
  [CDAS_LANDSAT_MOSAIC]: [
    {
      title: 'OpenGeoHub (2025)',
      link: 'https://peerj.com/articles/18585/',
    },
  ],
  [COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_BURNT_AREA_DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_BURNT_AREA_MONTHLY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_BURNT_AREA_DAILY_V4]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_1KM_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  // remove if you want the credits to not show on datasource level
  [DATASOURCES.CLMS]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_1KM_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_1KM_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_1KM_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_1KM_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_1KM_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_1KM_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_1KM_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_1KM_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_1KM_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_1KM_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_1KM_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_300M_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_300M_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_300M_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_300M_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_300M_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_300M_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_300M_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_300M_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_300M_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_300M_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_300M_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_300M_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_300M_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_300M_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWI_12_5KM_10DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWI_12_5KM_DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWI_1KM_DAILY]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [DATASOURCES.CCM]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_VHR_IMAGE_2018_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_VHR_IMAGE_2021_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_VHR_IMAGE_2024_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_MR_THERMAL_LST_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [CDSE_CCM_HR_LANDCOVER_COLLECTION]: [
    {
      ...copernicus,
      link: 'https://www.copernicus.eu/en/contributing-missions',
    },
  ],
  [COPERNICUS_CLMS_DMP_300M_10DAILY_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_300M_10DAILY_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_300M_10DAILY_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_300M_10DAILY_RT5]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_300M_10DAILY_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_5KM_10DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_5KM_10DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NDVI_1KM_STATS_V3]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NDVI_300M_10DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NDVI_300M_10DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NDVI_300M_10DAILY_V3]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SSM_1KM_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LSP_300M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LSP_300M_YEARLY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LCC_100M_YEARLY_V3]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_5KM_HOURLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_5KM_HOURLY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT5]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WB_300M_10DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WB_1KM_10DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWE_5KM_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWE_5KM_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SCE_EUROPE_500M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SCE_NH_1KM_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WB_300M_MONTHLY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LIE_500M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LIE_250M_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WB_100M_MONTHLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],

  [COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LCM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_TCD_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LIE_500M_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWI_1KM_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LSWT_NRT_GLOBAL_1KM_10DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT0]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT6]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_UA_LCU_2018_VECTOR]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_UA_LCU_2021_VECTOR]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_UA_STL_2021_VECTOR]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_PA_LCU_2021_VECTOR]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_UA_BUILDING_HEIGHT_EUROPE_10M_3YEARLY_V1_2021]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DLTC_EUROPE_20M_3YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_DLT_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_DAILY_CYCLE_GLOBAL_3KM_10DAILY_V3]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_SECONDARY_CROP_TYPES_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_TYPES_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_HERBACEOUS_COVER_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_CPSCE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_FOREST_ADDITIONAL_SUPPORT_LAYER_EUROPE_10M_3YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_CLOUD_CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_SAR_WET_SNOW_EUROPE_UTM_60M_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_WET_DRY_SNOW_EUROPE_UTM_60M_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_GAP_FILLED_FRACTIONAL_SNOW_COVER_EUROPE_UTM_60M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_WATER_COVER_DURATION_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_BROADLEAVED_COVER_DENSITY_EUROPE_100M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_CONIFEROUS_COVER_DENSITY_EUROPE_100M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_100M_3YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_100M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_CLCPLUS_LULUCF_INSTANCE_EUROPE_100M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SSM_1KM_DAILY_V2]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_SWI_1KM_DAILY_V3]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_EOSD_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_EOSV_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_LENGTH_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_LSLOPE_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_MAXD_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_MAXV_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_MINV_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_QFLAG_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_RSLOPE_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_SOSD_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_SOSV_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_SPROD_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
  [COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1]: [
    {
      ...copernicus,
      link: 'https://land.copernicus.eu/en',
    },
  ],
};
