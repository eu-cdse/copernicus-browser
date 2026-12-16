import { AttributeConsolidationPeriodValues } from '../../../api/OData/assets/attributes';
import {
  COPERNICUS_CLMS_BURNT_AREA_DAILY,
  COPERNICUS_CLMS_BURNT_AREA_MONTHLY,
  COPERNICUS_CLMS_DMP_1KM_10DAILY,
  COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL,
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
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT6,
  COPERNICUS_CLMS_SWI_12_5KM_10DAILY,
  COPERNICUS_CLMS_SWI_12_5KM_DAILY,
  COPERNICUS_CLMS_SWI_1KM_DAILY,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT0,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT1,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT2,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT5,
  COPERNICUS_CLMS_DMP_300M_10DAILY_RT6,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT6,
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
  COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4,
  COPERNICUS_CLMS_BURNT_AREA_DAILY_V4,
  COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4,
  COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1,
  COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1,
  COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1,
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
  COPERNICUS_CLMS_UA_LCU_2021_VECTOR,
  COPERNICUS_CLMS_UA_LCU_2018_VECTOR,
  COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR,
  COPERNICUS_CLMS_UA_STL_2021_VECTOR,
  COPERNICUS_CLMS_PA_LCU_2021_VECTOR,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT1,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT2,
  COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT6,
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
  COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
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
} from '../../SearchPanel/dataSourceHandlers/dataSourceConstants';

export const DEFAULT_SELECTED_CONSOLIDATION_PERIOD_INDEX = 0;

export const CLMS_OPTIONS = [
  {
    label: 'Bio-geophysical Parameters',
    id: 'Bio-geophysical Parameters',
    options: [
      {
        label: 'Auxiliary data',
        id: 'Auxiliary data',
        options: [
          {
            label: 'Cloud Mask',
            id: 'Cloud Mask',
            options: [
              {
                label: 'clms_wsi_cloud-classification_europe_utm_20m_daily_v1',
                id: COPERNICUS_CLMS_WSI_CLOUD_CLASSIFICATION_EUROPE_UTM_20M_DAILY_V1,
              },
            ],
          },
        ],
      },
      {
        label: 'Evapotranspiration',
        id: 'Evapotranspiration',
        options: [
          {
            label: 'clms_global_eta_300m_v1_10daily_geotiff',
            id: COPERNICUS_CLMS_ETA_GLOBAL_300M_10DAILY_V1,
          },
          { label: 'clms_global_hf_300m_v1_daily_geotiff', id: COPERNICUS_CLMS_HF_GLOBAL_300M_DAILY_V1 },
        ],
      },
      {
        label: 'Snow',
        id: 'Snow',
        options: [
          {
            label: 'Snow Cover Extent',
            id: 'Snow Cover Extent',
            options: [
              {
                label: 'clms_wsi_fractional-snow-cover_europe_utm_20m_daily_v2',
                id: COPERNICUS_CLMS_WSI_FRACTIONAL_SNOW_COVER_EUROPE_UTM_20M_DAILY_V2,
              },
              {
                label: 'clms_wsi_gap-filled-fractional-snow-cover_europe_utm_60m_daily_v1',
                id: COPERNICUS_CLMS_WSI_GAP_FILLED_FRACTIONAL_SNOW_COVER_EUROPE_UTM_60M_DAILY_V1,
              },
              {
                label: 'clms_global_sce_500m_v1_daily_geotiff',
                id: COPERNICUS_CLMS_SCE_EUROPE_500M_DAILY_V1,
              },
              { label: 'clms_nh_sce_1km_v1_daily_geotiff', id: COPERNICUS_CLMS_SCE_NH_1KM_DAILY_V1 },
              { label: 'sce_global_1km_daily_v1', id: COPERNICUS_CLMS_SCE_GLOBAL_1KM_DAILY_V1 },
              {
                label: 'clms_wsi_snow-phenology-s1-s2_europe_utm_60m_yearly_v1',
                id: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S1_S2_EUROPE_UTM_60M_YEARLY_V1,
              },
              {
                label: 'clms_wsi_snow-phenology-s2_europe_utm_20m_yearly_v1',
                id: COPERNICUS_CLMS_WSI_SNOW_PHENOLOGY_S2_EUROPE_UTM_20M_YEARLY_V1,
              },
            ],
          },

          {
            label: 'Snow State',
            id: 'Snow State',
            options: [
              {
                label: 'clms_wsi_sar-wet-snow_europe_utm_60m_daily_v2',
                id: COPERNICUS_CLMS_WSI_SAR_WET_SNOW_EUROPE_UTM_60M_DAILY_V2,
              },
              {
                label: 'clms_wsi_wet-dry-snow_europe_utm_60m_daily_v2',
                id: COPERNICUS_CLMS_WSI_WET_DRY_SNOW_EUROPE_UTM_60M_DAILY_V2,
              },
            ],
          },
          {
            label: 'Snow Water Equivalent',
            id: 'Snow Water Equivalent',
            options: [
              { label: 'clms_global_swe_5km_v1_daily_geotiff', id: COPERNICUS_CLMS_SWE_5KM_DAILY_V1 },
              { label: 'clms_global_swe_5km_v2_daily_geotiff', id: COPERNICUS_CLMS_SWE_5KM_DAILY_V2 },
            ],
          },
        ],
      },
      {
        label: 'Soil Moisture',
        id: 'Soil Moisture',
        options: [
          {
            label: 'Soil Water Index',
            id: 'Soil Water Index',
            options: [
              // { label: 'swi-timeseries_global_12.5km_daily', id: 'swi-timeseries_global_12.5km_daily' },
              // { label: 'swi-static_global_12.5km_daily', id: 'swi-static_global_12.5km_daily' },
              { label: 'clms_europe_swi_1km_v3_daily_geotiff', id: COPERNICUS_CLMS_SWI_1KM_DAILY },
              { label: 'swi_europe_1km_daily_v2_geotiff', id: COPERNICUS_CLMS_SWI_1KM_DAILY_V2 },
              { label: 'swi_global_1km_daily_v3', id: COPERNICUS_CLMS_SWI_1KM_DAILY_V3 },
              { label: 'clms_global_swi_12.5km_v3_daily_geotiff', id: COPERNICUS_CLMS_SWI_12_5KM_DAILY },
              { label: 'clms_global_swi_12.5km_v3_10daily_geotiff', id: COPERNICUS_CLMS_SWI_12_5KM_10DAILY },
              { label: 'swi_global_12.5km_daily_v4_geotiff', id: COPERNICUS_CLMS_SWI_12_5KM_DAILY_V4 },
              { label: 'swi_global_12.5km_10daily_v4_geotiff', id: COPERNICUS_CLMS_SWI_12_5KM_10DAILY_V4 },
            ],
          },
          {
            label: 'Surface Soil Moisture',
            id: 'Surface Soil Moisture',
            options: [
              { label: 'ssm_europe_1km_daily', id: COPERNICUS_CLMS_SSM_1KM_DAILY_V1 },
              { label: 'ssm_global_1km_daily_v2', id: COPERNICUS_CLMS_SSM_1KM_DAILY_V2 },
            ],
          },
        ],
      },
      {
        label: 'Temperature and Reflectance',
        id: 'Temperature and Reflectance',
        options: [
          {
            label: 'Land Surface Temperature',
            id: 'Land Surface Temperature',
            options: [
              { label: 'lst_global_3km_hourly_v3', id: COPERNICUS_CLMS_LST_GLOBAL_3KM_HOURLY_V3 },
              { label: 'clms_global_lst_5km_v1_hourly_geotiff', id: COPERNICUS_CLMS_LST_5KM_HOURLY_V1 },
              { label: 'clms_global_lst_5km_v2_hourly_geotiff', id: COPERNICUS_CLMS_LST_5KM_HOURLY_V2 },
              { label: 'lst-tci_global_3km_10daily_v3', id: COPERNICUS_CLMS_LST_TCI_GLOBAL_3KM_10DAILY_V3 },
              { label: 'lst-tci_global_5km_10daily_v1', id: COPERNICUS_CLMS_LST_5KM_10DAILY_V1 },
              { label: 'lst-tci_global_5km_10daily_v2', id: COPERNICUS_CLMS_LST_5KM_10DAILY_V2 },
              {
                label: 'lst-daily-cycle_global_3km_10daily_v3',
                id: COPERNICUS_CLMS_LST_DAILY_CYCLE_GLOBAL_3KM_10DAILY_V3,
              },
              {
                label: 'clms_global_lst_5km_v1_10daily-daily-cycle_geotiff',
                id: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V1,
              },
              {
                label: 'clms_global_lst_5km_v2_10daily-daily-cycle_geotiff',
                id: COPERNICUS_CLMS_LST_5KM_10DAILY_DAILY_CYCLE_V2,
              },
            ],
          },
          {
            label: 'Lake Surface Water Temperature',
            id: 'Lake Surface Water Temperature',
            options: [
              { label: 'lswt-offline_global_1km_10daily', id: COPERNICUS_CLMS_LSWT_OFFLINE_1KM_10DAILY_V1 },
              { label: 'lswt-nrt_global_1km_10daily', id: COPERNICUS_CLMS_LSWT_NRT_GLOBAL_1KM_10DAILY_V1 },
            ],
          },
          // {
          //   label: 'Top of Canopy Reflectances',
          //   id: 'Top of Canopy Reflectances',
          //   options: [{ label: 'toc_global_300m_daily', id: 'toc_global_300m_daily' }],
          // },
        ],
      },
      {
        label: 'Vegetation',
        id: 'Vegetation',
        options: [
          {
            label: 'Burnt Area',
            id: 'Burnt Area',
            options: [
              { label: 'ba_global_300m_daily', id: COPERNICUS_CLMS_BURNT_AREA_DAILY },
              { label: 'ba_global_300m_monthly', id: COPERNICUS_CLMS_BURNT_AREA_MONTHLY },
              { label: 'ba_global_300m_daily_v4', id: COPERNICUS_CLMS_BURNT_AREA_DAILY_V4 },
              { label: 'ba_global_300m_monthly_v4', id: COPERNICUS_CLMS_BURNT_AREA_MONTHLY_V4 },
            ],
          },
          {
            label: 'Dry/Gross Dry Matter Productivity',
            id: 'Dry/Gross Dry Matter Productivity',
            options: [
              {
                label: 'clms_global_dmp_300m_v1_10daily_geotiff_RT0',
                id: COPERNICUS_CLMS_DMP_300M_10DAILY_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_DMP_300M_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_DMP_300M_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_DMP_300M_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT5.label,
                    id: COPERNICUS_CLMS_DMP_300M_10DAILY_RT5,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_DMP_300M_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'dmp_global_300m_10daily_v2',
                id: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_DMP_GLOBAL_300M_10DAILY_V2_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_dmp_1km_v2_10daily_geotiff',
                id: COPERNICUS_CLMS_DMP_1KM_10DAILY,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_DMP_1KM_10DAILY,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_DMP_1KM_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_gdmp_300m_v1_10daily_geotiff_RT0',
                id: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT5.label,
                    id: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT5,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_GDMP_300M_10DAILY_V1_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_gdmp_300m_v2_10daily',
                id: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_GDMP_GLOBAL_300M_10DAILY_V2_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_gdmp_1km_v2_10daily_geotiff',
                id: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_GDMP_1KM_10DAILY_V2_RT6,
                  },
                ],
              },
            ],
          },
          {
            label: 'Net/Gross Primary Production',
            id: 'Net/Gross Primary Production',
            options: [
              {
                label: 'clms_global_npp_300m_v1_10daily_geotiff_RT0',
                id: COPERNICUS_CLMS_NPP_300M_10DAILY_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_NPP_300M_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_NPP_300M_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_NPP_300M_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_NPP_300M_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'npp_global_300m_10daily_v2',
                id: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_NPP_GLOBAL_300M_10DAILY_V2_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_gpp_300m_v1_10daily_geotiff_RT0',
                id: COPERNICUS_CLMS_GPP_300M_10DAILY_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_GPP_300M_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_GPP_300M_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_GPP_300M_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_GPP_300M_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_gpp_300m_10daily_v2',
                id: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_GPP_GLOBAL_300M_10DAILY_V2_RT6,
                  },
                ],
              },
            ],
          },
          {
            label: 'Vegetation Indices',
            id: 'Vegetation Indices',
            options: [
              {
                label: 'ndvi_global_300m_10daily_v1',
                id: COPERNICUS_CLMS_NDVI_300M_10DAILY_V1,
              },
              {
                label: 'ndvi_global_300m_10daily_v2',
                id: COPERNICUS_CLMS_NDVI_300M_10DAILY_V2,
              },
              {
                label: 'ndvi_global_300m_10daily_v3',
                id: COPERNICUS_CLMS_NDVI_300M_10DAILY_V3,
              },
              {
                label: 'ndvi_global_1km_10daily_v3',
                id: COPERNICUS_CLMS_VEGETATION_INDICES_NDVI_GLOBAL,
              },
              {
                label: 'ndvi_global_lst_1km_v3',
                id: COPERNICUS_CLMS_NDVI_1KM_STATS_V3,
              },
              // { label: 'ndvi_global_1km_10daily', id: 'ndvi_global_1km_10daily 2' },
              // { label: 'ndvi_global_300m_10daily', id: 'ndvi_global_300m_10daily 1' },
              // { label: 'ndvi_global_300m_10daily', id: 'ndvi_global_300m_10daily 2' },
              // {
              //   label: 'ndvi-sts-2015-2019_global_1km_10daily',
              //   id: 'ndvi-sts-2015-2019_global_1km_10daily 1',
              // },
              // {
              //   label: 'ndvi-sts-2015-2019_global_1km_10daily',
              //   id: 'ndvi-sts-2015-2019_global_1km_10daily 2',
              // },
              // { label: 'ndvi-lts-1997-2017_global_1km_10daily', id: 'ndvi-lts-1997-2017_global_1km_10daily' },
            ],
          },
          {
            label: 'Vegetation Seasonal Trajectories',
            id: 'Vegetation Seasonal Trajectories',
            options: [
              {
                label: 'clms_vpp_st-ppi_europe_utm_10m_10daily_v1',
                id: COPERNICUS_CLMS_VPP_ST_PPI_EUROPE_UTM_10M_10DAILY_V1,
              },
            ],
          },
          {
            label: 'Vegetation Phenology and Productivity Parameters',
            id: 'Vegetation Phenology and Productivity Parameters',
            options: [
              {
                label: 'lsp_global_300m_yearly_v1',
                id: COPERNICUS_CLMS_LSP_300M_YEARLY_V1,
              },
              {
                label: 'lsp_global_300m_yearly_v2',
                id: COPERNICUS_CLMS_LSP_300M_YEARLY_V2,
              },
              {
                label: 'clms_vpp_vpp-ampl_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_AMPL_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-eosd_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_EOSD_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-eosv_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_EOSV_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-length_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_LENGTH_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-lslope_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_LSLOPE_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-maxd_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_MAXD_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-maxv_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_MAXV_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-minv_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_MINV_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-qflag_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_QFLAG_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-rslope_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_RSLOPE_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-sosd_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_SOSD_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-sosv_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_SOSV_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-sprod_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_SPROD_EUROPE_UTM_10M_YEARLY_V1,
              },
              {
                label: 'clms_vpp_vpp-tprod_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_VPP_VPP_TPROD_EUROPE_UTM_10M_YEARLY_V1,
              },
            ],
          },
          {
            label: 'Vegetation Properties',
            id: 'Vegetation Properties',
            options: [
              {
                label: 'clms_global_fapar_300m_v1_10daily_geotiff',
                id: COPERNICUS_CLMS_FAPAR_300M_10DAILY,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_fapar_300m_v2_10daily_geotiff',
                id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_FAPAR_300M_10DAILY_V2_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_fapar_1km_v2_10daily_geotiff',
                id: COPERNICUS_CLMS_FAPAR_1KM_10DAILY,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_FAPAR_1KM_10DAILY,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_FAPAR_1KM_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_fcover_300m_v1_10daily_geotiff',
                id: COPERNICUS_CLMS_FCOVER_300M_10DAILY,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_FCOVER_300M_10DAILY,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_FCOVER_300M_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'fcover_global_300m_10daily_v2',
                id: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_FCOVER_GLOBAL_300M_10DAILY_V2_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_fcover_1km_v2_10daily_geotiff',
                id: COPERNICUS_CLMS_FCOVER_1KM_10DAILY,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_FCOVER_1KM_10DAILY,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_FCOVER_1KM_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_lai_300m_v1_10daily_geotiff',
                id: COPERNICUS_CLMS_LAI_300M_10DAILY,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_LAI_300M_10DAILY,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_LAI_300M_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_LAI_300M_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_LAI_300M_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_LAI_300M_10DAILY_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_lai_300m_v2_10daily_geotiff',
                id: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0,
                consolidationPeriods: [
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_LAI_GLOBAL_300M_10DAILY_V2_RT6,
                  },
                ],
              },
              {
                label: 'clms_global_lai_1km_v2_10daily_geotiff',
                id: COPERNICUS_CLMS_LAI_1KM_10DAILY,
                consolidationPeriods: [
                  {
                    label: 'None',
                    id: COPERNICUS_CLMS_LAI_1KM_10DAILY,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT0.label,
                    id: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT0,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT1.label,
                    id: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT1,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT2.label,
                    id: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT2,
                  },
                  {
                    label: AttributeConsolidationPeriodValues.RT6.label,
                    id: COPERNICUS_CLMS_LAI_1KM_10DAILY_RT6,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        label: 'Water Bodies',
        id: 'Water Bodies 1',
        options: [
          {
            label: 'Lake Water Quality',
            id: 'Lake Water Quality',
            options: [
              {
                label: 'clms_global_lwq_100m_v1_10daily-nrt_geotiff',
                id: COPERNICUS_CLMS_LWQ_100M_10DAILY_NRT_V1,
              },
              {
                label: 'clms_global_lwq_100m_v2_10daily-nrt_geotiff',
                id: COPERNICUS_CLMS_LWQ_NRT_GLOBAL_100M_10DAILY_V2,
              },
              {
                label: 'clms_global_lwq_300m_v1_10daily-nrt_geotiff',
                id: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V1,
              },
              {
                label: 'clms_global_lwq_300m_v2_10daily-nrt_geotiff',
                id: COPERNICUS_CLMS_LWQ_300M_10DAILY_NRT_V2,
              },
              {
                label: 'clms_global_lwq_300m_v1_10daily-reproc_geotiff',
                id: COPERNICUS_CLMS_LWQ_300M_10DAILY_REPROC_V1,
              },
            ],
          },
          {
            label: 'River and Lake Ice Extent',
            id: 'River and Lake Ice Extent',
            options: [
              // { label: 'lie-agg_europe_vector_daily', id: 'lie-agg_europe_vector_daily' },
              { label: 'lie_baltic_250m_daily_v1', id: COPERNICUS_CLMS_LIE_BALTIC_250M_DAILY_V1 },
              { label: 'clms_global_lie_250m_v2_daily_geotiff', id: COPERNICUS_CLMS_LIE_250M_DAILY_V2 },
              { label: 'clms_global_lie_500m_v1_daily_geotiff', id: COPERNICUS_CLMS_LIE_500M_DAILY_V1 },
              { label: 'clms_global_lie_500m_v2_daily_geotiff', id: COPERNICUS_CLMS_LIE_500M_DAILY_V2 },
            ],
          },
          {
            label: 'Water and Ice Cover',
            id: 'Water and Ice Cover',
            options: [
              {
                label: 'clms_wsi_ice-cover-duration_europe_utm_20m_yearly_v1',
                id: COPERNICUS_CLMS_WSI_ICE_COVER_DURATION_EUROPE_UTM_20M_YEARLY_V1,
              },
              {
                label: 'clms_wsi_water-ice-cover-s1_europe_utm_60m_daily_v1',
                id: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_EUROPE_UTM_60M_DAILY_V1,
              },
              {
                label: 'clms_wsi_water-ice-cover-s2_europe_utm_20m_daily_v1',
                id: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S2_EUROPE_UTM_20M_DAILY_V1,
              },
              {
                label: 'clms_wsi_water-ice-cover-s1-s2_europe_utm_20m_daily_v1',
                id: COPERNICUS_CLMS_WSI_WATER_ICE_COVER_S1_S2_EUROPE_UTM_20M_DAILY_V1,
              },
            ],
          },
          // {
          //   label: 'River and Lake Water Level',
          //   id: 'River and Lake Water Level',
          //   options: [
          //     { label: 'wl-lakes_global_vector_daily', id: 'wl-lakes_global_vector_daily' },
          //     { label: 'wl-rivers_global_vector_daily', id: 'wl-rivers_global_vector_daily' },
          //   ],
          // },
          {
            label: 'Water Bodies',
            id: 'Water Bodies 2',
            options: [
              { label: 'clms_global_wb_100m_v1_monthly_geotiff', id: COPERNICUS_CLMS_WB_100M_MONTHLY_V1 },
              { label: 'clms_global_wb_300m_v2_monthly_geotiff', id: COPERNICUS_CLMS_WB_300M_MONTHLY_V2 },
              { label: 'clms_global_wb_300m_v1_10daily_geotiff', id: COPERNICUS_CLMS_WB_300M_10DAILY_V1 },
              { label: 'clms_global_wb_1km_v2_10daily_geotiff', id: COPERNICUS_CLMS_WB_1KM_10DAILY_V2 },
            ],
          },
          {
            label: 'Water Extent',
            id: 'Water Extent',
            options: [
              {
                label: 'clms_wsi_high-resolution-water-layer_europe_laea_10m_3yearly_v1',
                id: COPERNICUS_CLMS_WSI_HIGH_RESOLUTION_WATER_LAYER_EUROPE_LAEA_10M_3YEARLY_V1,
              },
              {
                label: 'clms_wsi_water-cover-duration_europe_utm_10m_yearly_v1',
                id: COPERNICUS_CLMS_WSI_WATER_COVER_DURATION_EUROPE_UTM_10M_YEARLY_V1,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: 'Land Cover and Land Use in Priority Areas',
    id: 'Land Cover and Land Use in Priority Areas',
    options: [
      {
        label: 'Protected Areas',
        id: 'Protected Areas',
        options: [
          {
            id: 'PA_LCU',
            label: 'Land Cover and Land Use',
            options: [
              {
                label: 'clms_pa_lcu_2021_vector',
                id: COPERNICUS_CLMS_PA_LCU_2021_VECTOR,
              },
            ],
          },
        ],
      },
      {
        label: 'Urban Atlas',
        id: 'Urban Atlas',
        options: [
          {
            id: 'UA_BBH',
            label: 'Building Height',
            options: [
              {
                label: 'clms_ua_building-height_europe_10m_3yearly_v1',
                id: COPERNICUS_CLMS_UA_BUILDING_HEIGHT_EUROPE_10M_3YEARLY_V1_2021,
              },
            ],
          },
          {
            id: 'UA_LCU',
            label: 'Land Cover and Land Use',
            options: [
              { label: 'UA_LCU_2018_VECTOR', id: COPERNICUS_CLMS_UA_LCU_2018_VECTOR },
              { label: 'UA_LCU_2021_VECTOR', id: COPERNICUS_CLMS_UA_LCU_2021_VECTOR },
            ],
          },
          {
            id: 'UA_LCUC',
            label: 'Land Cover and Land Use Change',
            options: [{ label: 'UA_LCUC_2018_2021_VECTOR', id: COPERNICUS_CLMS_UA_LCUC_2018_2021_VECTOR }],
          },
          {
            id: 'UA_STL',
            label: 'Street Tree Layer',
            options: [{ label: 'UA_STL_2021_VECTOR', id: COPERNICUS_CLMS_UA_STL_2021_VECTOR }],
          },
        ],
      },
    ],
  },
  {
    label: 'Land Cover and Land Use Mapping',
    id: 'Land Cover and Land Use Mapping',
    options: [
      {
        label: 'CLCplus LULUCF Instance',
        id: 'CLCplus LULUCF Instance',
        options: [
          {
            label: 'clms_clcplus_lulucf-instance_europe_100m_yearly_v1',
            id: COPERNICUS_CLMS_CLCPLUS_LULUCF_INSTANCE_EUROPE_100M_YEARLY_V1,
          },
        ],
      },
      {
        label: 'Croplands',
        id: 'Croplands',
        options: [
          {
            label: 'Cropping Patterns',
            id: 'Cropping Patterns',
            options: [
              {
                label: 'Bare Soil After',
                id: 'Bare Soil After',
                options: [
                  {
                    label: 'clms_vlcc_bare-soil-after_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Bare Soil Before',
                id: 'Bare Soil Before',
                options: [{ label: 'cpbsb_10m_yearly_v1', id: COPERNICUS_CLMS_CPBSB_10M_YEARLY_V1 }],
              },
              {
                label: 'Cropping Seasons',
                id: 'Cropping Seasons',
                options: [
                  {
                    label: 'clms_vlcc_cropping-seasons_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Cropping Seasons Types',
                id: 'Cropping Seasons Types',
                options: [
                  {
                    label: 'clms_vlcc_cropping-seasons-types_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_CROPPING_SEASONS_TYPES_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Fallow Land Duration',
                id: 'Fallow Land Duration',
                options: [{ label: 'cpfld_10m_yearly_v1', id: COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1 }],
              },
              {
                label: 'Fallow Land Presence',
                id: 'Fallow Land Presence',
                options: [{ label: 'cpflp_10m_yearly_v1', id: COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1 }],
              },
              {
                label: 'Main Crop Duration',
                id: 'Main Crop Duration',
                options: [
                  {
                    label: 'clms_vlcc_main-crop-duration_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Main Crop Emergence',
                id: 'Main Crop Emergence',
                options: [
                  {
                    label: 'clms_vlcc_main-crop-emergence_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Main Crop Harvest',
                id: 'Main Crop Harvest',
                options: [
                  {
                    label: 'clms_vlcc_main-crop-harvest_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Secondary Crop Duration',
                id: 'Secondary Crop Duration',
                options: [
                  {
                    label: 'clms_vlcc_secondary-crop-duration_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_DURATION_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Secondary Crop Emergence',
                id: 'Secondary Crop Emergence',
                options: [
                  {
                    label: 'clms_vlcc_secondary-crop-emergence_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_CPSCE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Secondary Crop Types',
                id: 'Secondary Crop Types',
                options: [
                  {
                    label: 'clms_vlcc_secondary-crop-types_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_SECONDARY_CROP_TYPES_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
            ],
          },
          {
            label: 'Crop Types',
            id: 'Crop Types 1',
            options: [
              {
                label: 'Crop Types',
                id: 'Crop Types 2',
                options: [
                  {
                    label: 'clms_vlcc_crop-types_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        label: 'Dynamic Land Cover',
        id: 'Dynamic Land Cover',
        options: [
          { label: 'clms_global_lcc_100m_v3_yearly_geotiff', id: COPERNICUS_CLMS_LCC_100M_YEARLY_V3 },
          { label: 'lcm_global_10m_yearly_v1', id: COPERNICUS_CLMS_LCM_10M_YEARLY_V1 },
          { label: 'tcd_pantropical_10m_yearly_v1', id: COPERNICUS_CLMS_TCD_10M_YEARLY_V1 },
        ],
      },
      {
        label: 'Grasslands',
        id: 'Grasslands',
        options: [
          {
            label: 'Grassland and Herbaceous',
            id: 'Grassland and Herbaceous',
            options: [
              {
                label: 'Grassland',
                id: 'Grassland',
                options: [
                  {
                    label: 'clms_vlcc_grassland_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1,
                  },
                  {
                    label: 'clms_vlcc_grassland_europe_100m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_100M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Grassland Change',
                id: 'Grassland Change',
                options: [
                  {
                    label: 'grac_20m_3yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Ploughing Indicator',
                id: 'Ploughing Indicator',
                options: [
                  {
                    label: 'clms_vlcc_ploughing-indicator_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_PLOUGHING_INDICATOR_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Herbaceous Cover',
                id: 'Herbaceous Cover',
                options: [
                  {
                    label: 'clms_vlcc_herbaceous-cover_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_HERBACEOUS_COVER_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
            ],
          },
          {
            label: 'Grassland Mowing Events',
            id: 'Grassland Mowing Events',
            options: [
              {
                label: 'Grassland Mowing Dates',
                id: 'Grassland Mowing Dates',
                options: [
                  {
                    label: 'clms_vlcc_grassland-mowing-dates_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_DATES_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Grassland Mowing Events',
                id: 'Grassland Mowing Events 2',
                options: [
                  {
                    label: 'clms_vlcc_grassland-mowing-events_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        label: 'Tree Cover and Forests',
        id: 'Tree Cover and Forests',
        options: [
          {
            label: 'Dominant Leaf Type',
            id: 'Dominant Leaf Type',
            options: [
              {
                label: 'Broadleaved Cover Density',
                id: 'Broadleaved Cover Density',
                options: [
                  {
                    label: 'clms_vlcc_broadleaved-cover-density_europe_100m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_BROADLEAVED_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Coniferous Cover Density',
                id: 'Coniferous Cover Density',
                options: [
                  {
                    label: 'clms_vlcc_coniferous-cover-density_europe_100m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_CONIFEROUS_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Dominant Leaf Type',
                id: 'Dominant Leaf Type 2',
                options: [
                  {
                    label: 'clms_vlcc_dominant-leaf-type_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_DLT_10M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Dominant Leaf Type Change',
                id: 'Dominant Leaf Type Change',
                options: [
                  {
                    label: 'clms_vlcc_dominant-leaf-type-change_europe_20m_3yearly_v1',
                    id: COPERNICUS_CLMS_DLTC_EUROPE_20M_3YEARLY_V1,
                  },
                ],
              },
            ],
          },
          {
            label: 'Forest Type',
            id: 'Forest Type',
            options: [
              {
                label: 'Forest Type',
                id: 'Forest Type 2',
                options: [
                  {
                    label: 'clms_vlcc_forest-type_europe_10m_3yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_10M_3YEARLY_V1,
                  },
                  {
                    label: 'clms_vlcc_forest-type_europe_100m_3yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_FOREST_TYPE_EUROPE_100M_3YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Forest Additional Support Layer',
                id: 'Forest Additional Support Layer',
                options: [
                  {
                    label: 'clms_vlcc_forest-additional-support-layer_europe_10m_3yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_FOREST_ADDITIONAL_SUPPORT_LAYER_EUROPE_10M_3YEARLY_V1,
                  },
                ],
              },
            ],
          },
          {
            label: 'Tree Cover Density',
            id: 'Tree Cover Density',
            options: [
              {
                label: 'Tree Cover Density',
                id: 'Tree Cover Density 2',
                options: [
                  {
                    label: 'clms_vlcc_tree-cover-density_europe_10m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1,
                  },
                  {
                    label: 'clms_vlcc_tree-cover-density_europe_100m_yearly_v1',
                    id: COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_100M_YEARLY_V1,
                  },
                ],
              },
              {
                label: 'Tree Cover Presence Change',
                id: 'Tree Cover Presence Change',
                options: [{ label: 'tcpc_20m_3yearly_v1', id: COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1 }],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const filterCLMSOptionsByDatasets = (options, allowedDatasetIds = []) => {
  if (!allowedDatasetIds || allowedDatasetIds.length === 0) {
    return options;
  }

  const filterNode = (node) => {
    if (node.options && node.options.length > 0) {
      const filteredChildren = node.options.map(filterNode).filter(Boolean);
      if (filteredChildren.length > 0) {
        return { ...node, options: filteredChildren };
      }
      return null;
    }

    const allIds = [node.id, ...(node.consolidationPeriods?.map((cp) => cp.id) ?? [])]; // CP-level filtering is left intentionally to the render layer
    return allIds.some((id) => allowedDatasetIds.includes(id)) ? node : null;
  };

  return options.map(filterNode).filter(Boolean);
};

export const flattenCLMSOptionsWithParent = (options, parentPath) => {
  const arr = options.map((opt) => {
    if (opt.options) {
      return flattenCLMSOptionsWithParent(opt.options, opt.id);
    }
    return { ...opt, parentPath: parentPath };
  });

  return arr.flat();
};

export const flattenCLMSCategoryOptions = (options) => {
  const arr = options.map((opt) => {
    if (opt.options && opt.options.length > 0) {
      return [opt, ...flattenCLMSCategoryOptions(opt.options)];
    }
    return [];
  });

  return arr.flat();
};
