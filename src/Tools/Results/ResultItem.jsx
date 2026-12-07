import React, { useEffect, useMemo } from 'react';
import { t } from 'ttag';

import store, { productDownloadSlice, notificationSlice, visualizationSlice, clmsSlice } from '../../store';
import { EOBButton } from '../../junk/EOBCommon/EOBButton/EOBButton';
import { connect } from 'react-redux';
import oDataHelpers, { getDatasetIdFromProductType } from '../../api/OData/ODataHelpers';
import moment from 'moment';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import { useODataDownload } from '../../hooks/useODataDownload';
import { ResultItemFooter } from './ResultItemFooter';

import {
  S1_CDAS_EW_HH,
  S1_CDAS_EW_HHHV,
  S1_CDAS_EW_VV,
  S1_CDAS_EW_VVVH,
  S1_CDAS_IW_VV,
  S1_CDAS_IW_VVVH,
  S1_CDAS_IW_HH,
  S1_CDAS_IW_HHHV,
  CCM_HYPERSPECTRAL_COLLECTIONS,
  CCM_THERMAL_COLLECTIONS,
  CCM_VHR_COLLECTIONS,
  DEM_COPERNICUS_30_CDAS,
} from '../SearchPanel/dataSourceHandlers/dataSourceConstants';
import { getDataSourceHandler } from '../SearchPanel/dataSourceHandlers/dataSourceHandlers';
import { constructBBoxFromBounds } from '../../Controls/ImgDownload/ImageDownload.utils';
import { getLeafletBoundsFromGeoJSON } from '../../utils/geojson.utils';
import { mergeSearchConfig } from '../../utils/searchConfigPersistence';
import { DATASOURCES, reqConfigMemoryCache } from '../../const';
import ProductPreview from './ProductPreview/ProductPreview';
import { handleError } from './BrowseProduct/BrowseProduct.utils';
import { AttributeNames } from '../../api/OData/assets/attributes';
import { getTagsFromAttributes } from '../../api/OData/OData.utils';
import {
  CLMS_OPTIONS,
  flattenCLMSOptionsWithParent,
} from '../VisualizationPanel/CollectionSelection/CLMSCollectionSelection.utils';
import CustomCheckbox from '../../components/CustomCheckbox/CustomCheckbox';
import {
  doesUserHaveAccessToCCMHyperspectralVisualization,
  doesUserHaveAccessToCCMThermalVisualization,
  doesUserHaveAccessToCCMVisualization,
  doesUserHaveAccessToCopDem30Visualization,
} from '../VisualizationPanel/CollectionSelection/AdvancedSearch/ccmProductTypeAccessRightsConfig';
import { handleCLMSConsolidationPeriod } from '../../utils/clms';
import { getPlatformShortName, normalizeResult } from './Results.utils';
import {
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS,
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
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS,
  COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS,
} from '../SearchPanel/dataSourceHandlers/CLMSVLCCSpecificConst';

const VLCC_DATASET_IDENTIFIER_TO_LAYER_ID = {
  [COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLP]:
    COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS.FLP,
  [COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_DATASET_IDENTIFIERS.FLPCL]:
    COPERNICUS_CLMS_CPFLP_10M_YEARLY_V1_LAYER_IDS.FLPCL,
  [COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSA]:
    COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS.CPBSA,
  [COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPBSACL]:
    COPERNICUS_CLMS_CPBSA_10M_YEARLY_V1_LAYER_IDS.CPBSACL,
  [COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLD]:
    COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS.CPFLD,
  [COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPFLDCL]:
    COPERNICUS_CLMS_CPFLD_10M_YEARLY_V1_LAYER_IDS.CPFLDCL,
  [COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCD]:
    COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS.CPMCD,
  [COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCDCL]:
    COPERNICUS_CLMS_CPMCD_10M_YEARLY_V1_LAYER_IDS.CPMCDCL,
  [COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPC]:
    COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS.TCPC,
  [COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_DATASET_IDENTIFIERS.TCPCCL]:
    COPERNICUS_CLMS_VLCC_TCPC_20M_3YEARLY_V1_LAYER_IDS.TCPCCL,
  [COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRAC]:
    COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS.GRAC,
  [COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_DATASET_IDENTIFIERS.GRACCL]:
    COPERNICUS_CLMS_VLCC_GRASSLAND_CHANGE_EUROPE_20M_3YEARLY_V1_LAYER_IDS.GRACCL,
  [COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRA]:
    COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRA,
  [COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRACL]:
    COPERNICUS_CLMS_VLCC_GRASSLAND_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRACL,
  [COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRAME]:
    COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRAME,
  [COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.GRAMECL]:
    COPERNICUS_CLMS_VLCC_GRASSLAND_MOWING_EVENTS_EUROPE_10M_YEARLY_V1_LAYER_IDS.GRAMECL,
  [COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCD]:
    COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS.TCD,
  [COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.TCDCL]:
    COPERNICUS_CLMS_VLCC_TREE_COVER_DENSITY_EUROPE_10M_YEARLY_V1_LAYER_IDS.TCDCL,
  [COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLT]:
    COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS.DLT,
  [COPERNICUS_CLMS_DLT_10M_YEARLY_V1_DATASET_IDENTIFIERS.DLTCL]:
    COPERNICUS_CLMS_DLT_10M_YEARLY_V1_LAYER_IDS.DLTCL,
  [COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTY]:
    COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS.CTY,
  [COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CTYCL]:
    COPERNICUS_CLMS_VLCC_CROP_TYPES_EUROPE_10M_YEARLY_V1_LAYER_IDS.CTYCL,
  [COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCH]:
    COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCH,
  [COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCHCL]:
    COPERNICUS_CLMS_VLCC_MAIN_CROP_HARVEST_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCHCL,
  [COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCE]:
    COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCE,
  [COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_DATASET_IDENTIFIERS.CPMCECL]:
    COPERNICUS_CLMS_VLCC_MAIN_CROP_EMERGENCE_EUROPE_10M_YEARLY_V1_LAYER_IDS.CPMCECL,
};

export const ErrorMessage = {
  visualizationNotSupported: () => t`Visualization for this product type is not supported yet`,
  visualizationNotPossible: () => `Visualisation for this product is not possible`,
  ingestionDelay: () =>
    t`Visualisation for this product is not possible yet due to ingestion delay. Please try again later`,
  visualizeOfflineProduct: () => t`Visualization for offline products is not supported`,
  downloadOfflineProduct: () =>
    t`This product is currently unavailable and can not be downloaded. Add it to Workspace to order it.`,
  CCMAccessRoleNotEligible: () =>
    t`You are not eligible to use this feature. More info [here](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/ccm-how-to-register).`,
  atleastOneProductSelected: () => t`At least one product needs to be selected.`,
  productAlreadySavedToWorkspace: () => t`This product has already been saved to the workspace.`,
  landsatAccessRoleNotEligible: () => t`You are not eligible to use this feature.`,
  modisAccessRoleNotEligible: () => t`You are not eligible to use this feature.`,
};

const visualizationButtonDisabled = (tile, user) => {
  const datasetId = getDatasetIdFromProductType(tile?.productType, tile?.attributes);
  if (!datasetId) {
    return ErrorMessage.visualizationNotSupported();
  }

  if (!tile.online) {
    return ErrorMessage.visualizeOfflineProduct();
  }

  // Some Landsat-8/9 products have cloudCoverLand === -1 and cloudCover === undefined
  // which means that the sensingTime is at night, so visualization is not possible
  const cloudCoverAttribute = tile.attributes.find((attr) => attr.Name === 'cloudCover');
  const cloudCoverLandAttribute = tile.attributes.find((attr) => attr.Name === 'cloudCoverLand');
  if (
    cloudCoverLandAttribute !== undefined &&
    cloudCoverLandAttribute.Value === -1 &&
    cloudCoverAttribute === undefined
  ) {
    return ErrorMessage.visualizationNotSupported();
  }

  const hasAccessToCCMVisualization = doesUserHaveAccessToCCMVisualization(user.access_token);
  if (CCM_VHR_COLLECTIONS.includes(datasetId) && !hasAccessToCCMVisualization) {
    return ErrorMessage.CCMAccessRoleNotEligible();
  }

  if (
    CCM_THERMAL_COLLECTIONS.includes(datasetId) &&
    !doesUserHaveAccessToCCMThermalVisualization(user.access_token)
  ) {
    return ErrorMessage.CCMAccessRoleNotEligible();
  }

  if (
    CCM_HYPERSPECTRAL_COLLECTIONS.includes(datasetId) &&
    !doesUserHaveAccessToCCMHyperspectralVisualization(user.access_token)
  ) {
    return ErrorMessage.CCMAccessRoleNotEligible();
  }

  // COP DEM 30m is restricted to CCM users (issue #1185); a non-CCM user can still land here via
  // search results even though it's hidden from the visualization dropdown, since search results
  // are populated from OData independently of CollectionSelection.jsx's CCM gating.
  if (
    datasetId === DEM_COPERNICUS_30_CDAS &&
    !doesUserHaveAccessToCopDem30Visualization(user?.access_token)
  ) {
    return ErrorMessage.CCMAccessRoleNotEligible();
  }

  return false;
};

const checkProductVisualization = async (datasetId, { geometry, sensingTime, attributes }, layerId) => {
  const dsh = getDataSourceHandler(datasetId);
  if (!(datasetId && dsh && geometry && sensingTime)) {
    return ErrorMessage.visualizationNotSupported();
  }

  const nominalDate = attributes.find((attr) => attr.Name === AttributeNames.nominalDate)?.Value;
  const fromTime = moment(nominalDate ?? sensingTime)
    .utc()
    .startOf('day')
    .toDate();
  const toTime = moment(nominalDate ?? sensingTime)
    .utc()
    .endOf('day')
    .toDate();

  const bbox = constructBBoxFromBounds(getLeafletBoundsFromGeoJSON(geometry));

  const { tiles } = await dsh.findTiles({
    datasetId: datasetId,
    layerId: layerId,
    bbox: bbox,
    fromTime: fromTime,
    toTime: toTime,
    nDates: 1,
    offset: 0,
    reqConfig: reqConfigMemoryCache,
    maxCloudCoverPercent: 100,
  });

  if (!(tiles && tiles.length)) {
    return moment.utc().diff(moment.utc(sensingTime), 'hours') < 6
      ? ErrorMessage.ingestionDelay()
      : ErrorMessage.visualizationNotPossible();
  }

  return null;
};

const createNewAbortController = () => new AbortController();

const setNewAbortController = (productId) => {
  const controller = createNewAbortController();
  store.dispatch(
    productDownloadSlice.actions.setCancelToken({
      productId: productId,
      cancelToken: controller,
    }),
  );
};

const ResultItem = ({
  userToken,
  tile,
  onResultSelected,
  onHover,
  onStopHover,
  modalId,
  zoom,
  productDownloadProgress,
  productDownloadCancelTokens,
  searchFormData,
  isResultChecked,
  onResultCheck,
  isAuthenticated,
  user,
  isProductAlreadySavedToWorkspace,
}) => {
  // Normalize the tile to ensure consistent format
  const normalizedTile = normalizeResult(tile);
  const { sensingTime, name, instrumentShortName, size, contentLength } = normalizedTile;
  const platformShortName = getPlatformShortName(normalizedTile);

  const [{ downloadError }, downloadProduct] = useODataDownload();
  const tileTags = useMemo(() => getTagsFromAttributes(normalizedTile), [normalizedTile]);

  useEffect(() => {
    if (downloadError) {
      handleError(downloadError);
    }
  }, [downloadError]);

  useEffect(() => {
    if (!productDownloadCancelTokens[tile.id]) {
      setNewAbortController(tile.id);
    }
  }, [normalizedTile.id, productDownloadCancelTokens, tile.id]);

  const visualize = async ({ onResultSelected, tile }) => {
    const datasetId = getDatasetIdFromProductType(tile?.productType, tile?.attributes);
    let vlccLayerId;
    const collectionName = tile?.attributes.find((att) => att.Name === 'collectionName');
    if (collectionName?.Value === DATASOURCES.CLMS) {
      const clmsOptionsWithParent = flattenCLMSOptionsWithParent(CLMS_OPTIONS, DATASOURCES.CLMS);
      const { consolidationPeriodIndex, clmsDataset } = handleCLMSConsolidationPeriod(
        datasetId,
        clmsOptionsWithParent,
      );

      if (consolidationPeriodIndex !== undefined) {
        store.dispatch(clmsSlice.actions.setSelectedConsolidationPeriodIndex(consolidationPeriodIndex));
      }

      store.dispatch(clmsSlice.actions.setSelectedPath(clmsDataset.parentPath));
      store.dispatch(clmsSlice.actions.setSelectedCollection(clmsDataset.id));

      // VLCC datasets expose multiple layers under a single datasourceId, each backed by a separate
      // BYOC collection. The datasetIdentifier attribute on the search result tells us which layer
      // the product belongs to, so we set the layerId accordingly before visualizing.
      const datasetIdentifier = tile?.attributes.find((att) => att.Name === 'datasetIdentifier')?.Value;
      vlccLayerId = VLCC_DATASET_IDENTIFIER_TO_LAYER_ID[datasetIdentifier];

      if (vlccLayerId) {
        store.dispatch(visualizationSlice.actions.setLayerId(vlccLayerId));
      }
    }

    const productVisualizationError = await checkProductVisualization(datasetId, tile, vlccLayerId);
    if (productVisualizationError) {
      store.dispatch(notificationSlice.actions.displayError(productVisualizationError));
      return;
    }

    if (
      [
        S1_CDAS_IW_VV,
        S1_CDAS_IW_VVVH,
        S1_CDAS_IW_HH,
        S1_CDAS_IW_HHHV,
        S1_CDAS_EW_HH,
        S1_CDAS_EW_HHHV,
        S1_CDAS_EW_VV,
        S1_CDAS_EW_VVVH,
      ].includes(datasetId)
    ) {
      const orbitDirection = searchFormData?.collectionForm?.selectedFilters?.S1?.orbitDirection;
      if (orbitDirection) {
        store.dispatch(
          visualizationSlice.actions.setOrbitDirection(
            orbitDirection.length > 0 ? orbitDirection.map((direction) => direction.value) : undefined,
          ),
        );
      }
    }

    onResultSelected({ ...tile, datasetId: datasetId });
  };

  const downloadInProgress =
    productDownloadProgress[normalizedTile.id] !== null &&
    productDownloadProgress[normalizedTile.id] !== undefined;

  const visualizeButtonDisabled = visualizationButtonDisabled(normalizedTile, user);
  return (
    <div
      onMouseEnter={() => onHover(normalizedTile)}
      onMouseLeave={onStopHover}
      className="result-item"
      role="listitem"
    >
      <div className="container">
        {onResultCheck && (
          <CustomCheckbox
            className={'tile-checkbox'}
            inputClassName="white"
            checked={isResultChecked}
            onChange={() => onResultCheck(normalizedTile)}
            disabled={isProductAlreadySavedToWorkspace}
            disabledTitle={ErrorMessage.productAlreadySavedToWorkspace()}
          />
        )}
        <ProductPreview product={normalizedTile} validate={true} />
        <div className="details">
          <div className="title" title={name}>
            {name}
          </div>
          <div className="content">
            {platformShortName ? (
              <div className="detail" title={oDataHelpers.formatAttributesNames('mission')}>
                <div>{oDataHelpers.formatAttributesNames('mission')}:</div>
                <div>
                  {platformShortName.length > 30 ? `${platformShortName.slice(0, 30)}...` : platformShortName}
                </div>
              </div>
            ) : null}
            {instrumentShortName ? (
              <div className="detail" title={oDataHelpers.formatAttributesNames('instrument')}>
                <div>{oDataHelpers.formatAttributesNames('instrument')}:</div>
                <div>{instrumentShortName}</div>
              </div>
            ) : null}
            {contentLength && contentLength > 0 ? (
              <div className="detail" title={oDataHelpers.formatAttributesNames('size')}>
                <div>{oDataHelpers.formatAttributesNames('size')}:</div>
                <div>{size}</div>
              </div>
            ) : null}
            {sensingTime ? (
              <div className="detail" title={oDataHelpers.formatAttributesNames('sensingTime')}>
                <div>{oDataHelpers.formatAttributesNames('sensingTime')}:</div>
                <div>{sensingTime}</div>
              </div>
            ) : null}
          </div>
        </div>
        <EOBButton
          disabled={!!visualizeButtonDisabled}
          text={t`Visualise`}
          className="small ellipsis"
          onClick={() => {
            mergeSearchConfig({ shouldShowAdvancedSearchTab: false });
            visualize({ onResultSelected, tile: normalizedTile, currentZoom: zoom });
          }}
          title={
            visualizeButtonDisabled
              ? visualizeButtonDisabled
              : t`Visualise the latest acquisition for this day/location`
          }
        />
        <ResultItemFooter
          userToken={userToken}
          tile={normalizedTile}
          tags={tileTags}
          modalId={modalId}
          downloadInProgress={downloadInProgress}
          downloadProduct={downloadProduct}
          cancelToken={productDownloadCancelTokens[normalizedTile.id]}
          isAuthenticated={isAuthenticated}
        />
      </div>
      {downloadInProgress && (
        <ProgressBar
          value={productDownloadProgress[normalizedTile.id]}
          onCancel={() => {
            productDownloadCancelTokens[normalizedTile.id].abort();
            setNewAbortController(normalizedTile.id);
          }}
        />
      )}
    </div>
  );
};

const mapStoreToProps = (store) => ({
  userToken: store.auth.user.access_token,
  selectedResult: store.searchResults.selectedResult,
  modalId: store.modal.id,
  selectedLanguage: store.language.selectedLanguage,
  productDownloadProgress: store.productDownload.progress,
  productDownloadCancelTokens: store.productDownload.cancelTokens,
  searchFormData: store.searchResults.searchFormData,
  user: store.auth.user,
});

export default connect(mapStoreToProps, null)(ResultItem);
