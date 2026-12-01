import React, { useMemo } from 'react';
import { GeoJSON, Rectangle, Marker } from 'react-leaflet';
import { isRectangle } from '../../utils/geojson.utils';
import { toLeafletBoundsTuple } from '../../utils/leafletBounds.utils';
import { aoiStyle, loiStyle } from '../const';

const GeometryOverlays = ({
  aoiGeometry,
  aoiBounds,
  aoiLastEdited,
  loiGeometry,
  loiLastEdited,
  poiPosition,
  poiLastEdited,
}) => {
  // Memoized: react-leaflet's Rectangle compares `bounds` by reference and calls setBounds on change.
  const aoiBoundsTuple = useMemo(() => toLeafletBoundsTuple(aoiBounds), [aoiBounds]);

  return (
    <>
      {aoiGeometry && !isRectangle(aoiGeometry) && (
        <GeoJSON id="aoi-layer" data={aoiGeometry} key={aoiLastEdited} style={() => aoiStyle} />
      )}

      {aoiGeometry && aoiBounds && isRectangle(aoiGeometry) && (
        <Rectangle id="aoi-layer" bounds={aoiBoundsTuple} key={aoiLastEdited} {...aoiStyle} />
      )}

      {loiGeometry && (
        <GeoJSON id="loi-layer" data={loiGeometry} key={loiLastEdited} style={() => loiStyle} />
      )}

      {poiPosition ? <Marker id="poi-layer" position={poiPosition} key={poiLastEdited} /> : null}
    </>
  );
};

export default React.memo(GeometryOverlays);
