import { DATASOURCES } from '../../../const';
import {
  CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION,
  CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION,
  CDSE_CCM_HR_LANDCOVER_COLLECTION,
  CDSE_CCM_MR_THERMAL_LST_COLLECTION,
  CDSE_CCM_VHR_IMAGE_2018_COLLECTION,
  CDSE_CCM_VHR_IMAGE_2021_COLLECTION,
  CDSE_CCM_VHR_IMAGE_2024_COLLECTION,
  CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION,
} from './dataSourceConstants';
import moment from 'moment';
import { LocationIdSHv3 } from '@sentinel-hub/sentinelhub-js';
import { t } from 'ttag';

import AbstractBYOCDataSourceHandler from './AbstractBYOCDataSourceHandler';
import {
  getCCMCollectionMarkdown,
  getCCMHRHyperspectralAirborneMarkdown,
  getCCMHRHyperspectralHyperfieldMarkdown,
  getCCMHRLandcoverMarkdown,
  getCCMMRThermalLSTMarkdown,
  getCCMVHRImage2018Markdown,
  getCCMVHRImage2021Markdown,
  getCCMVHRImage2024Markdown,
  getCCMVHRImageMosaic2024Markdown,
} from './DatasourceRenderingComponents/dataSourceTooltips/CCMTooltip';

import {
  CCM_HR_HYPERSPECTRAL_AIRBORNE_BANDS,
  CCM_HR_HYPERSPECTRAL_HYPERFIELD_BANDS,
  CCM_HR_LANDCOVER_BANDS,
  CCM_MR_THERMAL_LST_BANDS,
  CCM_VHR_IMAGE_2018_BANDS,
  CCM_VHR_IMAGE_2021_BANDS,
  CCM_VHR_IMAGE_2024_BANDS,
  CCM_VHR_IMAGE_2024_MOSAIC_BANDS,
} from './datasourceAssets/CCMBands';
import { CCM_KNOWN_COLLECTIONS } from './knownCollections';

export default class CCMDataSourceHandler extends AbstractBYOCDataSourceHandler {
  getDatasetSearchLabels = () => ({
    [CDSE_CCM_VHR_IMAGE_2018_COLLECTION]: t`VHR Europe 2018`,
    [CDSE_CCM_VHR_IMAGE_2021_COLLECTION]: t`VHR Europe 2021`,
    [CDSE_CCM_VHR_IMAGE_2024_COLLECTION]: t`VHR Europe 2024`,
    [CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION]: t`VHR Europe 2024 Mosaic`,
    [CDSE_CCM_MR_THERMAL_LST_COLLECTION]: t`MR Thermal LST`,
    [CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION]: t`HR Hyperspectral Airborne`,
    [CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION]: t`HR Hyperspectral Hyperfield`,
    [CDSE_CCM_HR_LANDCOVER_COLLECTION]: t`HR Landcover`,
  });

  urls = {
    [CDSE_CCM_VHR_IMAGE_2018_COLLECTION]: [],
    [CDSE_CCM_VHR_IMAGE_2021_COLLECTION]: [],
    [CDSE_CCM_VHR_IMAGE_2024_COLLECTION]: [],
    [CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION]: [],
    [CDSE_CCM_MR_THERMAL_LST_COLLECTION]: [],
    [CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION]: [],
    [CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION]: [],
    [CDSE_CCM_HR_LANDCOVER_COLLECTION]: [],
  };
  datasets = [];
  allLayers = [];
  datasource = DATASOURCES.CCM;
  searchGroupLabel = 'Copernicus Contributing Missions';

  leafletZoomConfig = {
    [CDSE_CCM_VHR_IMAGE_2018_COLLECTION]: {
      min: 8,
      max: 25,
    },
    [CDSE_CCM_VHR_IMAGE_2021_COLLECTION]: {
      min: 8,
      max: 25,
    },
    [CDSE_CCM_VHR_IMAGE_2024_COLLECTION]: {
      min: 8,
      max: 25,
    },
    [CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION]: {
      min: 7,
      max: 25,
    },
    [CDSE_CCM_MR_THERMAL_LST_COLLECTION]: {
      min: 7,
      max: 25,
    },
    [CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION]: {
      min: 8,
      max: 25,
    },
    [CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION]: {
      min: 8,
      max: 25,
    },
    [CDSE_CCM_HR_LANDCOVER_COLLECTION]: {
      min: 8,
      max: 25,
    },
  };

  KNOWN_COLLECTIONS = CCM_KNOWN_COLLECTIONS;

  KNOWN_COLLECTIONS_LOCATIONS = {
    [CDSE_CCM_VHR_IMAGE_2018_COLLECTION]: LocationIdSHv3.cdse,
    [CDSE_CCM_VHR_IMAGE_2021_COLLECTION]: LocationIdSHv3.cdse,
    [CDSE_CCM_VHR_IMAGE_2024_COLLECTION]: LocationIdSHv3.cdse,
    [CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION]: LocationIdSHv3.cdse,
    [CDSE_CCM_MR_THERMAL_LST_COLLECTION]: LocationIdSHv3.cdse,
    [CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION]: LocationIdSHv3.cdse,
    [CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION]: LocationIdSHv3.cdse,
    [CDSE_CCM_HR_LANDCOVER_COLLECTION]: LocationIdSHv3.cdse,
  };

  MIN_MAX_DATES = {
    [CDSE_CCM_VHR_IMAGE_2018_COLLECTION]: {
      minDate: moment.utc('2017-01-01'),
      maxDate: moment.utc('2019-12-31'),
    },
    [CDSE_CCM_VHR_IMAGE_2021_COLLECTION]: {
      minDate: moment.utc('2020-01-01'),
      maxDate: moment.utc('2022-12-31'),
    },
    [CDSE_CCM_VHR_IMAGE_2024_COLLECTION]: {
      minDate: moment.utc('2023-01-01'),
      maxDate: moment.utc('2025-12-31'),
    },
    [CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION]: {
      minDate: moment.utc('2024-01-01'),
      maxDate: moment.utc('2024-01-01'),
    },
    [CDSE_CCM_MR_THERMAL_LST_COLLECTION]: {
      minDate: moment.utc('2025-02-26'),
      maxDate: moment.utc('2026-07-02'),
    },
    [CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION]: {
      minDate: moment.utc('2025-06-01'),
      maxDate: null,
    },
    // Hyperfield-1 keeps acquiring, so the collection has no end date. Starts on 2025-01-01 so the
    // earlier L1C/L2A scenes (opened from search results) stay selectable (issue #1385).
    [CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION]: {
      minDate: moment.utc('2025-01-01'),
      maxDate: null,
    },
    // Earliest known acquisition (2025-04-09); left open-ended in case Kuva Space adds more maps.
    [CDSE_CCM_HR_LANDCOVER_COLLECTION]: {
      minDate: moment.utc('2025-04-09'),
      maxDate: null,
    },
  };

  getDescription = () => getCCMCollectionMarkdown();

  getBands = (datasetId) => {
    switch (datasetId) {
      case CDSE_CCM_VHR_IMAGE_2018_COLLECTION:
        return CCM_VHR_IMAGE_2018_BANDS;
      case CDSE_CCM_VHR_IMAGE_2021_COLLECTION:
        return CCM_VHR_IMAGE_2021_BANDS;
      case CDSE_CCM_VHR_IMAGE_2024_COLLECTION:
        return CCM_VHR_IMAGE_2024_BANDS;
      case CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION:
        return CCM_VHR_IMAGE_2024_MOSAIC_BANDS;
      case CDSE_CCM_MR_THERMAL_LST_COLLECTION:
        return CCM_MR_THERMAL_LST_BANDS;
      case CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION:
        return CCM_HR_HYPERSPECTRAL_AIRBORNE_BANDS;
      case CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION:
        return CCM_HR_HYPERSPECTRAL_HYPERFIELD_BANDS;
      case CDSE_CCM_HR_LANDCOVER_COLLECTION:
        return CCM_HR_LANDCOVER_BANDS;
      default:
        return null;
    }
  };

  getDescriptionForDataset = (datasetId) => {
    switch (datasetId) {
      case CDSE_CCM_VHR_IMAGE_2018_COLLECTION:
        return getCCMVHRImage2018Markdown();
      case CDSE_CCM_VHR_IMAGE_2021_COLLECTION:
        return getCCMVHRImage2021Markdown();
      case CDSE_CCM_VHR_IMAGE_2024_COLLECTION:
        return getCCMVHRImage2024Markdown();
      case CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION:
        return getCCMVHRImageMosaic2024Markdown();
      case CDSE_CCM_MR_THERMAL_LST_COLLECTION:
        return getCCMMRThermalLSTMarkdown();
      case CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION:
        return getCCMHRHyperspectralAirborneMarkdown();
      case CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION:
        return getCCMHRHyperspectralHyperfieldMarkdown();
      case CDSE_CCM_HR_LANDCOVER_COLLECTION:
        return getCCMHRLandcoverMarkdown();
      default:
        return null;
    }
  };

  getCollectionByDatasetId(datasetId) {
    return Object.keys(this.KNOWN_COLLECTIONS).find((collection) =>
      this.KNOWN_COLLECTIONS[collection].includes(datasetId),
    );
  }

  getDefaultScalingFactor(datasetId) {
    // V100 holds Kelvin × 100 (~24000-31000), so scale 310 K to 1
    if (datasetId === CDSE_CCM_MR_THERMAL_LST_COLLECTION) {
      return 1 / 31000;
    }
    // Airborne bands hold surface reflectance × 10000
    if (datasetId === CDSE_CCM_HR_HYPERSPECTRAL_AIRBORNE_COLLECTION) {
      return 1 / 10000;
    }
    // Hyperfield bands are already float reflectance
    if (datasetId === CDSE_CCM_HR_HYPERSPECTRAL_HYPERFIELD_COLLECTION) {
      return 1;
    }
    return 1 / 1000;
  }

  // Land cover holds discrete class values, so a band-composite custom script would be meaningless.
  supportsCustomLayer(datasetId) {
    if (datasetId === CDSE_CCM_HR_LANDCOVER_COLLECTION) {
      return false;
    }
    return super.supportsCustomLayer(datasetId);
  }

  supportsFindProductsForCurrentView = (datasetId) => {
    switch (datasetId) {
      case CDSE_CCM_VHR_IMAGE_MOSAIC_2024_COLLECTION:
        return false;
      // Not linked to search results: HR L1C products are visualized from Hyperfield, because Landcover
      // only holds land cover maps for a few dates (issue #1385). A search would not be limited to it.
      case CDSE_CCM_HR_LANDCOVER_COLLECTION:
        return false;
      default:
        return true;
    }
  };
}
