import L from 'leaflet';
import geo_area from '@mapbox/geojson-area';

export function roundDegrees(deg, zoom) {
  if (!Number.isFinite(deg)) {
    return deg;
  }
  if (!Number.isFinite(zoom)) {
    return deg;
  }
  const zRnd = Math.min(31, Math.max(0, Math.ceil(zoom))); // [0..31] is needed for shifting
  const degPerPix = 360 / 256 / (1 << zRnd);
  return deg.toFixed(Math.max(0, -Math.floor(Math.log10(0.5 * degPerPix))));
}

export function wgs84ToMercator({ lat, lng }) {
  const projected = L.Projection.SphericalMercator.project({ lat, lng });
  return projected;
}

export function convertToWgs84(xy) {
  const R2D = 180 / Math.PI;
  const A = 6378137.0;

  return [(xy[0] * R2D) / A, (Math.PI * 0.5 - 2.0 * Math.atan(Math.exp(-xy[1] / A))) * R2D];
}

export function getCoordsFromBounds(bounds, isLatLng, shouldWrap = true) {
  let coords = [];
  const sw = shouldWrap ? bounds.getSouthWest().wrap() : bounds.getSouthWest();
  const se = shouldWrap ? bounds.getSouthEast().wrap() : bounds.getSouthEast();
  const ne = shouldWrap ? bounds.getNorthEast().wrap() : bounds.getNorthEast();
  const nw = shouldWrap ? bounds.getNorthWest().wrap() : bounds.getNorthWest();
  if (!isLatLng) {
    coords.push([sw.lng, sw.lat]);
    coords.push([se.lng, se.lat]);
    coords.push([ne.lng, ne.lat]);
    coords.push([nw.lng, nw.lat]);
    coords.push([sw.lng, sw.lat]);
  } else {
    coords.push([sw.lat, sw.lng]);
    coords.push([se.lat, se.lng]);
    coords.push([ne.lat, ne.lng]);
    coords.push([nw.lat, nw.lng]);
    coords.push([sw.lat, sw.lng]);
  }

  return coords;
}

export function bboxToPolygon(bbox) {
  const west = Number(bbox[0]);
  const south = Number(bbox[1]);
  const east = Number(bbox[2]);
  const north = Number(bbox[3]);

  const lowLeft = [west, south];
  const topLeft = [west, north];
  const topRight = [east, north];
  const lowRight = [east, south];
  return {
    type: 'Polygon',
    crs: {
      type: 'name',
      properties: {
        name: 'urn:ogc:def:crs:EPSG::4326',
      },
    },
    coordinates: [[lowLeft, lowRight, topRight, topLeft, lowLeft]],
  };
}

export function getRecommendedResolution(boundsGeojson, selectedResult) {
  const areaM2 = geo_area.geometry(boundsGeojson);
  const resolution = Math.max(
    selectedResult.resolution || 10, // resolution of the layer is a minimal allowed value
    Math.min(selectedResult.fisResolutionCeiling || 2000, Math.ceil(Math.sqrt(areaM2 / 1000))), // we would like to get a bit more than 1000 points
  );
  return resolution;
}

export function getMapDOMSize() {
  const mapDOMElement = document.getElementById('map');
  return {
    width: mapDOMElement ? mapDOMElement.clientWidth : window.innerWidth,
    height: mapDOMElement ? mapDOMElement.clientHeight : window.innerHeight,
  };
}
