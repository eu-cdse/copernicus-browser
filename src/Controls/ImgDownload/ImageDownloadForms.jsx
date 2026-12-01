import React from 'react';
import { CRS_EPSG3857, CRS_EPSG4326 } from '@sentinel-hub/sentinelhub-js';
import { t } from 'ttag';

import BasicForm from './BasicForm';
import AnalyticalForm from './AnalyticalForm';
import PrintForm from './PrintForm';
import TerrainViewerForm from './TerrainViewerForm';
import StickerForm from './StickerForm';
import { RESOLUTION_OPTIONS, RESOLUTION_DIVISORS, AVAILABLE_CRS } from './consts';
import { constructBBoxFromBounds, getDimensionsInMeters, getImageDimensions } from './ImageDownload.utils';
import store, { notificationSlice } from '../../store';
import { getUtmCrsFromBbox } from '../../utils/utm';
import { requireBoundsJson } from '../../utils/leafletBounds.utils';
import ImageDownloadPreview from './ImageDownloadPreview';

export const TABS = {
  BASIC: 'basic',
  ANALYTICAL: 'analytical',
  PRINT: 'print',
  TERRAIN_VIEWER: '3d',
  STICKER: 'sticker',
};

export function ImageDownloadForms(props) {
  const {
    selectedTab,
    hasLegendData,
    allLayers,
    allBands,
    isCurrentLayerCustom,
    supportedImageFormats,
    addingMapOverlaysPossible,
    defaultWidth,
    defaultHeight,
    allowShowLogoAnalytical,
    hasAoi,
    hasLoi,
    aoiBounds,
    mapBounds,
    isUserLoggedIn,
    basicFormState,
    analyticalFormState,
    printFormState,
    terrainViewerFormState,
    updateFormData,
    updateSelectedBands,
    updateSelectedLayers,
    setBasicFormState,
    setAnalyticalFormState,
    setPrintFormState,
    setTerrainViewerFormState,
    stickerFormState,
    setStickerFormState,
    showComparePanel,
    isAnalyticalModeAndLayersNotLoaded,
    isAnalyticalModeAndNothingSelected,
    isDataFusionAndKMZSelected,
    hasActiveEffects,
    isZoomLevelOK,
    isAnalyticalModeAndOnlyRawBands,
    areImageDimensionsValid,
    activeExternalLayer,
  } = props;

  const bounds = hasAoi ? aoiBounds : mapBounds;
  const { width: imageWidth, height: imageHeight } = getImageSize();

  function onErrorMessage(message) {
    store.dispatch(notificationSlice.actions.displayError(message));
  }

  function getImageSize() {
    const { selectedCrs, customResolution, selectedResolution } = analyticalFormState;

    if (selectedResolution === RESOLUTION_OPTIONS.CUSTOM) {
      return getImageDimensions(bounds, customResolution, selectedCrs);
    }

    const { defaultWidth, defaultHeight } = props;
    const resolutionDivisor = RESOLUTION_DIVISORS[selectedResolution].value;
    return {
      width: Math.floor(defaultWidth / resolutionDivisor),
      height: Math.floor(defaultHeight / resolutionDivisor),
    };
  }

  function renderImageSize() {
    return `${imageWidth} x ${imageHeight} px`;
  }

  function renderCRSResolution(selectedResolution, selectedCrs) {
    const { defaultWidth, defaultHeight } = props;
    const resolutionDivisor = RESOLUTION_DIVISORS[selectedResolution].value;
    if (selectedCrs === CRS_EPSG4326.authId) {
      const { west, south, east, north } = requireBoundsJson(bounds);
      const widthDegrees = east - west;
      const heightDegrees = north - south;
      const resLat = (heightDegrees * resolutionDivisor) / defaultHeight;
      const resLng = (widthDegrees * resolutionDivisor) / defaultWidth;
      const resLatInMinAndSec =
        resLat * 60.0 > 1.0
          ? `${(resLat * 60).toFixed(1)}` + t`min/px`
          : `${(resLat * 3600).toFixed(1)}` + t`sec/px`;
      const resLngInMinAndSec =
        resLng * 60.0 > 1.0
          ? `${(resLng * 60).toFixed(1)}` + t`min/px`
          : `${(resLng * 3600).toFixed(1)}` + t`sec/px`;
      return (
        <div className="wgs84-resolution">
          <div>{t`Resolution`}:</div>
          <div className="lat-lng">
            {t`lat.`}: {resLat.toFixed(7)} {t`deg/px`} ({resLatInMinAndSec})
          </div>
          <div className="lat-lng">
            {t`long.`}: {resLng.toFixed(7)} {t`deg/px`} ({resLngInMinAndSec})
          </div>
        </div>
      );
    }
    const { width } = getDimensionsInMeters(bounds, selectedCrs);
    const resolution = (width * resolutionDivisor) / defaultWidth;
    const formattedResolution = resolution >= 2 ? Math.floor(resolution) : resolution.toFixed(1);
    return t`Projected resolution: ${formattedResolution} m/px`;
  }

  function displayDownloadWarning(condition, message) {
    if (!condition) {
      return null;
    }
    return (
      <div className="image-download-warning">
        <i className="fa fa-exclamation-circle" />
        {message}
      </div>
    );
  }

  function getCrsOptions() {
    const utmAuthId = getUtmCrsFromBbox(constructBBoxFromBounds(bounds));
    const availableCrs = [
      AVAILABLE_CRS[CRS_EPSG3857.authId],
      AVAILABLE_CRS[CRS_EPSG4326.authId],
      AVAILABLE_CRS[utmAuthId],
    ];
    return availableCrs;
  }

  const disabledImagePreviewDownload =
    isAnalyticalModeAndNothingSelected ||
    isDataFusionAndKMZSelected ||
    isAnalyticalModeAndLayersNotLoaded ||
    !isZoomLevelOK ||
    isAnalyticalModeAndOnlyRawBands;

  return (
    <div className="image-download-forms">
      {displayDownloadWarning(
        isDataFusionAndKMZSelected,
        t`Error: Data fusion does not support KMZ/JPG and KMZ/PNG formats.`,
      )}
      <h3>{t`Image download`}</h3>
      {selectedTab === TABS.BASIC && (
        <BasicForm
          {...basicFormState}
          updateFormData={(field, newValue) => updateFormData(field, newValue, setBasicFormState)}
          addingMapOverlaysPossible={addingMapOverlaysPossible}
          hasLegendData={hasLegendData}
          onErrorMessage={onErrorMessage}
          isUserLoggedIn={isUserLoggedIn}
          isBasicForm={true}
          hasAoi={hasAoi}
          hasLoi={hasLoi}
          isExternalLayer={!!activeExternalLayer}
        />
      )}
      {selectedTab === TABS.ANALYTICAL && (
        <AnalyticalForm
          {...analyticalFormState}
          updateFormData={(field, newValue) => updateFormData(field, newValue, setAnalyticalFormState)}
          updateSelectedLayers={updateSelectedLayers}
          updateSelectedBands={updateSelectedBands}
          allLayers={allLayers}
          allBands={allBands}
          isCurrentLayerCustom={isCurrentLayerCustom}
          renderImageSize={renderImageSize}
          areImageDimensionsValid={areImageDimensionsValid}
          renderCRSResolution={renderCRSResolution}
          onErrorMessage={onErrorMessage}
          supportedImageFormats={supportedImageFormats}
          allowShowLogoAnalytical={allowShowLogoAnalytical}
          hasAoi={hasAoi}
          hasActiveEffects={hasActiveEffects}
          getCrsOptions={getCrsOptions}
        />
      )}
      {selectedTab === TABS.PRINT && (
        <PrintForm
          {...printFormState}
          updateFormData={(field, newValue) => updateFormData(field, newValue, setPrintFormState)}
          addingMapOverlaysPossible={addingMapOverlaysPossible}
          hasLegendData={hasLegendData}
          onErrorMessage={onErrorMessage}
          heightToWidthRatio={defaultHeight / defaultWidth}
          isUserLoggedIn={isUserLoggedIn}
        />
      )}
      {selectedTab === TABS.TERRAIN_VIEWER && (
        <TerrainViewerForm
          {...terrainViewerFormState}
          updateFormData={(field, newValue) => updateFormData(field, newValue, setTerrainViewerFormState)}
          addingMapOverlaysPossible={addingMapOverlaysPossible}
          hasLegendData={hasLegendData}
          onErrorMessage={onErrorMessage}
          heightToWidthRatio={defaultHeight / defaultWidth}
          isUserLoggedIn={isUserLoggedIn}
        />
      )}
      {selectedTab === TABS.STICKER && (
        <StickerForm
          {...stickerFormState}
          updateFormData={(field, newValue) => updateFormData(field, newValue, setStickerFormState)}
        />
      )}
      {!disabledImagePreviewDownload && (
        <ImageDownloadPreview
          analyticalFormLayers={analyticalFormState.selectedLayers}
          selectedTab={selectedTab}
          hasAoi={hasAoi}
          cropToAoi={selectedTab === TABS.BASIC ? basicFormState.cropToAoi : hasAoi}
          disabledDownload={disabledImagePreviewDownload}
          drawGeoToImg={selectedTab === TABS.BASIC ? basicFormState.drawGeoToImg : false}
          showComparePanel={showComparePanel}
          selectedCrs={CRS_EPSG4326.authId}
          imageFormat={
            selectedTab === TABS.BASIC ? basicFormState.imageFormat : analyticalFormState.imageFormat
          }
          overlayVariant={stickerFormState?.overlayVariant}
        />
      )}
    </div>
  );
}
