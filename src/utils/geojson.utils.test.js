import bboxPolygon from '@turf/bbox-polygon';
import L from 'leaflet';
import {
  buildSearchGeometry,
  countGeometryVertices,
  geometryToBBoxGeometry,
  boundsToPolygon,
  estimateWktLength,
  isValidGeometry,
  getPolygonDefect,
  getFixedSizeBBoxBounds,
  parseSessionAoi,
  DEFAULT_MAX_GEOMETRY_CHARS,
} from './geojson.utils';

// Helper to create a mock Leaflet bounds object
const createMockBounds = (southWest, northEast) => ({
  _southWest: { lat: southWest[0], lng: southWest[1] },
  _northEast: { lat: northEast[0], lng: northEast[1] },
});

// Simple polygon with 5 vertices (a rectangle) - well under default char limit
const simplePolygon = {
  type: 'Polygon',
  coordinates: [
    [
      [10, 40],
      [20, 40],
      [20, 50],
      [10, 50],
      [10, 40],
    ],
  ],
};

// Polygon with 20 vertices - under default 500 char limit (~372 chars estimated)
const polygon20Vertices = {
  type: 'Polygon',
  coordinates: [
    Array.from({ length: 20 }, (_, i) => {
      const angle = (i / 20) * 2 * Math.PI;
      return [Math.cos(angle) * 10, Math.sin(angle) * 10];
    }),
  ],
};

// Polygon with 27 vertices - just under default 500 char limit (~498 chars estimated)
const polygon27Vertices = {
  type: 'Polygon',
  coordinates: [
    Array.from({ length: 27 }, (_, i) => {
      const angle = (i / 27) * 2 * Math.PI;
      return [Math.cos(angle) * 10, Math.sin(angle) * 10];
    }),
  ],
};

// Polygon with 28 vertices - just over default 500 char limit (~516 chars estimated)
const polygon28Vertices = {
  type: 'Polygon',
  coordinates: [
    Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * 2 * Math.PI;
      return [Math.cos(angle) * 10, Math.sin(angle) * 10];
    }),
  ],
};

// Complex polygon with many vertices (150) - well over default limit
const complexPolygon = {
  type: 'Polygon',
  coordinates: [
    Array.from({ length: 150 }, (_, i) => {
      const angle = (i / 150) * 2 * Math.PI;
      return [Math.cos(angle) * 10 + 15, Math.sin(angle) * 10 + 45];
    }),
  ],
};

// MultiPolygon with total vertices under 100
const simpleMultiPolygon = {
  type: 'MultiPolygon',
  coordinates: [
    [
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
        [0, 0],
      ],
    ],
    [
      [
        [2, 2],
        [3, 2],
        [3, 3],
        [2, 3],
        [2, 2],
      ],
    ],
  ],
};

// MultiPolygon with total vertices over 100
const complexMultiPolygon = {
  type: 'MultiPolygon',
  coordinates: [
    [
      Array.from({ length: 60 }, (_, i) => {
        const angle = (i / 60) * 2 * Math.PI;
        return [Math.cos(angle) * 5, Math.sin(angle) * 5];
      }),
    ],
    [
      Array.from({ length: 60 }, (_, i) => {
        const angle = (i / 60) * 2 * Math.PI;
        return [Math.cos(angle) * 5 + 20, Math.sin(angle) * 5 + 20];
      }),
    ],
  ],
};

describe('countGeometryVertices', () => {
  test('counts vertices in a simple Polygon', () => {
    expect(countGeometryVertices(simplePolygon)).toBe(5);
  });

  test('counts vertices in a Polygon with 20 vertices', () => {
    expect(countGeometryVertices(polygon20Vertices)).toBe(20);
  });

  test('counts vertices in a Polygon with 27 vertices', () => {
    expect(countGeometryVertices(polygon27Vertices)).toBe(27);
  });

  test('counts vertices in a Polygon with 28 vertices', () => {
    expect(countGeometryVertices(polygon28Vertices)).toBe(28);
  });

  test('counts vertices in a simple MultiPolygon', () => {
    // Two polygons with 5 vertices each = 10 total
    expect(countGeometryVertices(simpleMultiPolygon)).toBe(10);
  });

  test('counts vertices in a complex MultiPolygon', () => {
    // Two polygons with 60 vertices each = 120 total
    expect(countGeometryVertices(complexMultiPolygon)).toBe(120);
  });

  test('returns 0 for null geometry', () => {
    expect(countGeometryVertices(null)).toBe(0);
  });

  test('returns 0 for undefined geometry', () => {
    expect(countGeometryVertices(undefined)).toBe(0);
  });

  test('returns 0 for geometry without coordinates', () => {
    expect(countGeometryVertices({ type: 'Polygon' })).toBe(0);
  });

  test('counts vertices in a Point', () => {
    expect(countGeometryVertices({ type: 'Point', coordinates: [10, 20] })).toBe(1);
  });

  test('counts vertices in a LineString', () => {
    expect(
      countGeometryVertices({
        type: 'LineString',
        coordinates: [
          [0, 0],
          [1, 1],
          [2, 2],
        ],
      }),
    ).toBe(3);
  });
});

describe('geometryToBBoxGeometry', () => {
  test('converts a Polygon to its bounding box', () => {
    const result = geometryToBBoxGeometry(simplePolygon);

    expect(result.type).toBe('Polygon');
    // Bounding box should be [10, 40] to [20, 50]
    // Verify it's a rectangle (5 coordinates forming a closed ring)
    expect(result.coordinates[0]).toHaveLength(5);

    // Extract min/max from the bbox polygon
    const coords = result.coordinates[0];
    const lngs = coords.map((c) => c[0]);
    const lats = coords.map((c) => c[1]);

    expect(Math.min(...lngs)).toBe(10);
    expect(Math.max(...lngs)).toBe(20);
    expect(Math.min(...lats)).toBe(40);
    expect(Math.max(...lats)).toBe(50);
  });

  test('converts a MultiPolygon with non-overlapping polygons to MultiPolygon of bboxes', () => {
    const result = geometryToBBoxGeometry(simpleMultiPolygon);

    // Non-overlapping polygons should remain as MultiPolygon
    expect(result.type).toBe('MultiPolygon');
    expect(result.coordinates).toHaveLength(2);

    // Each polygon should be converted to a bbox (5 vertices)
    expect(result.coordinates[0][0]).toHaveLength(5);
    expect(result.coordinates[1][0]).toHaveLength(5);
  });

  test('merges overlapping polygons into a unified polygon', () => {
    // Two overlapping polygons - their bboxes will intersect
    const overlappingMultiPolygon = {
      type: 'MultiPolygon',
      coordinates: [
        [
          [
            [0, 0],
            [2, 0],
            [2, 2],
            [0, 2],
            [0, 0],
          ],
        ],
        [
          [
            [1, 1],
            [3, 1],
            [3, 3],
            [1, 3],
            [1, 1],
          ],
        ],
      ],
    };

    const result = geometryToBBoxGeometry(overlappingMultiPolygon);

    // Overlapping bboxes should be merged into a single Polygon (L-shape union)
    expect(result.type).toBe('Polygon');

    // The merged polygon should encompass both: [0,0] to [3,3]
    const coords = result.coordinates[0];
    const lngs = coords.map((c) => c[0]);
    const lats = coords.map((c) => c[1]);

    expect(Math.min(...lngs)).toBe(0);
    expect(Math.max(...lngs)).toBe(3);
    expect(Math.min(...lats)).toBe(0);
    expect(Math.max(...lats)).toBe(3);
  });

  test('returns null for null input', () => {
    expect(geometryToBBoxGeometry(null)).toBeNull();
  });

  test('returns geometry as-is for Point', () => {
    const point = { type: 'Point', coordinates: [10, 20] };
    expect(geometryToBBoxGeometry(point)).toEqual(point);
  });
});

describe('estimateWktLength', () => {
  test('estimates WKT length for a simple Polygon', () => {
    // 5 vertices, Polygon: 12 + 5*18 = 102
    const estimate = estimateWktLength(simplePolygon);
    expect(estimate).toBe(102);
  });

  test('estimates WKT length for Polygon with 20 vertices', () => {
    // 20 vertices, Polygon: 12 + 20*18 = 372
    const estimate = estimateWktLength(polygon20Vertices);
    expect(estimate).toBe(372);
  });

  test('estimates WKT length for a simple MultiPolygon', () => {
    // 10 vertices total, 2 polygons, MultiPolygon: 15 + 2*4 + 10*18 = 203
    const estimate = estimateWktLength(simpleMultiPolygon);
    expect(estimate).toBe(203);
  });

  test('estimates WKT length for complex MultiPolygon', () => {
    // 120 vertices total, 2 polygons, MultiPolygon: 15 + 2*4 + 120*18 = 2183
    const estimate = estimateWktLength(complexMultiPolygon);
    expect(estimate).toBe(2183);
  });

  test('returns 0 for null geometry', () => {
    expect(estimateWktLength(null)).toBe(0);
  });

  test('returns 0 for undefined geometry', () => {
    expect(estimateWktLength(undefined)).toBe(0);
  });

  test('default max geometry chars is 500', () => {
    // Verify the constant is exported and has expected value
    expect(DEFAULT_MAX_GEOMETRY_CHARS).toBe(500);
  });
});

describe('buildSearchGeometry', () => {
  const mockMapBounds = createMockBounds([40, 10], [50, 20]);
  const mockAoiBounds = createMockBounds([41, 11], [49, 19]);
  const mockPoiBounds = createMockBounds([42, 12], [48, 18]);

  describe('WKT character threshold behavior', () => {
    test('uses original geometry when estimated WKT length is under default limit', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: simplePolygon });

      // Should return original geometry unchanged
      expect(geometry).toEqual(simplePolygon);
      expect(wasSimplified).toBe(false);
    });

    test('uses original geometry when estimated WKT length is under default limit (20 vertices)', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: polygon20Vertices });

      // Should return original geometry unchanged
      expect(geometry).toEqual(polygon20Vertices);
      expect(wasSimplified).toBe(false);
    });

    test('uses original geometry when estimated WKT length is at boundary (27 vertices ~498 chars)', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: polygon27Vertices });

      // 27 vertices = 12 + 27*18 = 498 chars, under 500 limit
      // Should return original geometry unchanged
      expect(geometry).toEqual(polygon27Vertices);
      expect(wasSimplified).toBe(false);
    });

    test('simplifies geometry to bbox when estimated WKT length exceeds default limit', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: polygon28Vertices });

      // 28 vertices = 12 + 28*18 = 516 chars, over 500 limit
      // Should be simplified to a bbox (5 vertices rectangle)
      expect(geometry.type).toBe('Polygon');
      expect(geometry.coordinates[0]).toHaveLength(5);
      expect(geometry).not.toEqual(polygon28Vertices);
      expect(wasSimplified).toBe(true);
    });

    test('simplifies complex polygon to bbox', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: complexPolygon });

      expect(geometry.type).toBe('Polygon');
      // Should be a rectangle (5 vertices)
      expect(geometry.coordinates[0]).toHaveLength(5);
      expect(wasSimplified).toBe(true);
    });

    test('uses original MultiPolygon when total estimated WKT length is under limit', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: simpleMultiPolygon });

      expect(geometry).toEqual(simpleMultiPolygon);
      expect(wasSimplified).toBe(false);
    });

    test('simplifies MultiPolygon to bbox MultiPolygon when estimated WKT length exceeds limit', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: complexMultiPolygon });

      expect(geometry.type).toBe('MultiPolygon');
      expect(geometry.coordinates).toHaveLength(2);
      // Each polygon should be simplified to 5 vertices
      expect(geometry.coordinates[0][0]).toHaveLength(5);
      expect(geometry.coordinates[1][0]).toHaveLength(5);
      expect(wasSimplified).toBe(true);
    });

    test('respects custom maxGeometryChars parameter - lower limit', () => {
      // With maxGeometryChars=50, even simple polygon should be simplified
      const { geometry, wasSimplified } = buildSearchGeometry({
        aoiGeometry: simplePolygon,
        maxGeometryChars: 50,
      });

      // estimateWktLength for simplePolygon (5 vertices) = 12 + 5*18 = 102 chars
      // Since 102 > 50, it should be simplified
      expect(geometry.type).toBe('Polygon');
      expect(geometry.coordinates[0]).toHaveLength(5);
      expect(wasSimplified).toBe(true);
    });

    test('respects custom maxGeometryChars parameter - higher limit', () => {
      // With maxGeometryChars=2000, even polygon28Vertices should not be simplified
      const { geometry, wasSimplified } = buildSearchGeometry({
        aoiGeometry: polygon28Vertices,
        maxGeometryChars: 2000,
      });

      // estimateWktLength for polygon28Vertices = 12 + 28*18 = 516 chars
      // Since 516 < 2000, it should not be simplified
      expect(geometry).toEqual(polygon28Vertices);
      expect(wasSimplified).toBe(false);
    });
  });

  describe('bbox conversion correctness', () => {
    test('bbox preserves the extent of the original polygon', () => {
      const trianglePolygon = {
        type: 'Polygon',
        coordinates: [
          Array.from({ length: 150 }, (_, i) => {
            // Create a triangle-ish shape with many vertices
            const t = i / 150;
            if (t < 0.33) {
              return [0 + t * 30, 0];
            }
            if (t < 0.66) {
              return [10, (t - 0.33) * 60];
            }
            return [10 - (t - 0.66) * 30, 20 - (t - 0.66) * 60];
          }),
        ],
      };

      const { geometry, wasSimplified } = buildSearchGeometry({ aoiGeometry: trianglePolygon });

      expect(wasSimplified).toBe(true);

      // Get original extent
      const originalCoords = trianglePolygon.coordinates[0];
      const originalMinLng = Math.min(...originalCoords.map((c) => c[0]));
      const originalMaxLng = Math.max(...originalCoords.map((c) => c[0]));
      const originalMinLat = Math.min(...originalCoords.map((c) => c[1]));
      const originalMaxLat = Math.max(...originalCoords.map((c) => c[1]));

      // Get bbox extent
      const bboxCoords = geometry.coordinates[0];
      const bboxMinLng = Math.min(...bboxCoords.map((c) => c[0]));
      const bboxMaxLng = Math.max(...bboxCoords.map((c) => c[0]));
      const bboxMinLat = Math.min(...bboxCoords.map((c) => c[1]));
      const bboxMaxLat = Math.max(...bboxCoords.map((c) => c[1]));

      // Bbox should have same extent as original
      expect(bboxMinLng).toBeCloseTo(originalMinLng, 5);
      expect(bboxMaxLng).toBeCloseTo(originalMaxLng, 5);
      expect(bboxMinLat).toBeCloseTo(originalMinLat, 5);
      expect(bboxMaxLat).toBeCloseTo(originalMaxLat, 5);
    });
  });

  describe('fallback priority', () => {
    test('aoiGeometry takes priority over all bounds', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({
        mapBounds: mockMapBounds,
        aoiBounds: mockAoiBounds,
        poiBounds: mockPoiBounds,
        aoiGeometry: simplePolygon,
      });

      expect(geometry).toEqual(simplePolygon);
      expect(wasSimplified).toBe(false);
    });

    test('combines aoiBounds and poiBounds when both exist and no aoiGeometry', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({
        mapBounds: mockMapBounds,
        aoiBounds: mockAoiBounds,
        poiBounds: mockPoiBounds,
      });

      // Should be a MultiPolygon combining both
      expect(geometry.type).toBe('MultiPolygon');
      expect(geometry.coordinates).toHaveLength(2);
      expect(wasSimplified).toBe(false);
    });

    test('uses aoiBounds when only aoiBounds exists', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({
        mapBounds: mockMapBounds,
        aoiBounds: mockAoiBounds,
      });

      expect(geometry.type).toBe('Polygon');
      // Should match aoiBounds extent
      const coords = geometry.coordinates[0];
      expect(coords[0]).toEqual([11, 41]); // SW corner
      expect(wasSimplified).toBe(false);
    });

    test('uses poiBounds when only poiBounds exists', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({
        mapBounds: mockMapBounds,
        poiBounds: mockPoiBounds,
      });

      expect(geometry.type).toBe('Polygon');
      // Should match poiBounds extent
      const coords = geometry.coordinates[0];
      expect(coords[0]).toEqual([12, 42]); // SW corner
      expect(wasSimplified).toBe(false);
    });

    test('falls back to mapBounds when no other geometry exists', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({
        mapBounds: mockMapBounds,
      });

      expect(geometry.type).toBe('Polygon');
      // Should match mapBounds extent
      const coords = geometry.coordinates[0];
      expect(coords[0]).toEqual([10, 40]); // SW corner
      expect(wasSimplified).toBe(false);
    });

    test('returns null geometry when no geometry or bounds provided', () => {
      const { geometry, wasSimplified } = buildSearchGeometry({});

      expect(geometry).toBeNull();
      expect(wasSimplified).toBe(false);
    });
  });
});

describe('boundsToPolygon', () => {
  test('converts Leaflet bounds to GeoJSON Polygon', () => {
    const bounds = createMockBounds([40, 10], [50, 20]);
    const result = boundsToPolygon(bounds);

    expect(result.type).toBe('Polygon');
    expect(result.coordinates[0]).toHaveLength(5);

    // Verify corners
    const coords = result.coordinates[0];
    expect(coords[0]).toEqual([10, 40]); // SW
    expect(coords[1]).toEqual([20, 40]); // SE
    expect(coords[2]).toEqual([20, 50]); // NE
    expect(coords[3]).toEqual([10, 50]); // NW
    expect(coords[4]).toEqual([10, 40]); // Close ring (back to SW)
  });

  describe('bounds shapes', () => {
    const legacy = createMockBounds([40, 10], [50, 20]);
    const plain = { south: 40, west: 10, north: 50, east: 20 };
    const leaflet = L.latLngBounds(L.latLng(40, 10), L.latLng(50, 20));

    test('plain, legacy and L.latLngBounds inputs give identical polygons', () => {
      const expected = boundsToPolygon(legacy);

      expect(boundsToPolygon(plain)).toEqual(expected);
      expect(boundsToPolygon(leaflet)).toEqual(expected);
      expect(expected.coordinates[0][0]).toEqual([10, 40]);
      expect(expected.coordinates[0][2]).toEqual([20, 50]);
    });
  });
});

describe('buildSearchGeometry with different bounds shapes', () => {
  const shapes = {
    legacy: {
      map: createMockBounds([40, 10], [50, 20]),
      aoi: createMockBounds([41, 11], [49, 19]),
      poi: createMockBounds([42, 12], [48, 18]),
    },
    plain: {
      map: { south: 40, west: 10, north: 50, east: 20 },
      aoi: { south: 41, west: 11, north: 49, east: 19 },
      poi: { south: 42, west: 12, north: 48, east: 18 },
    },
    leaflet: {
      map: L.latLngBounds(L.latLng(40, 10), L.latLng(50, 20)),
      aoi: L.latLngBounds(L.latLng(41, 11), L.latLng(49, 19)),
      poi: L.latLngBounds(L.latLng(42, 12), L.latLng(48, 18)),
    },
  };

  test.each([
    ['mapBounds', (s) => ({ mapBounds: s.map })],
    ['aoiBounds', (s) => ({ aoiBounds: s.aoi })],
    ['poiBounds', (s) => ({ poiBounds: s.poi })],
    ['aoiBounds and poiBounds', (s) => ({ aoiBounds: s.aoi, poiBounds: s.poi })],
  ])('%s: plain and L.latLngBounds match the legacy shape', (_label, args) => {
    const expected = buildSearchGeometry(args(shapes.legacy));

    expect(expected.geometry).not.toBeNull();
    expect(buildSearchGeometry(args(shapes.plain))).toEqual(expected);
    expect(buildSearchGeometry(args(shapes.leaflet))).toEqual(expected);
  });
});

describe('getFixedSizeBBoxBounds', () => {
  // @turf/helpers' mean earth radius, used to derive the expected geodesic offset independently
  // of the implementation.
  const EARTH_RADIUS_METERS = 6371008.8;

  test('at the equator with default 1m size, half-width equals half-height and matches the great-circle radius', () => {
    const lat = 0;
    const lng = 0;
    const [west, south, east, north] = getFixedSizeBBoxBounds(lat, lng);

    const expectedHalfDeg = (0.5 / EARTH_RADIUS_METERS) * (180 / Math.PI);

    expect(west).toBeCloseTo(lng - expectedHalfDeg, 12);
    expect(east).toBeCloseTo(lng + expectedHalfDeg, 12);
    expect(south).toBeCloseTo(lat - expectedHalfDeg, 12);
    expect(north).toBeCloseTo(lat + expectedHalfDeg, 12);

    // At the equator, longitude and latitude half-extents should match exactly
    expect(east - lng).toBeCloseTo(north - lat, 12);
  });

  test('at high latitude (60 degrees), longitude half-width is larger than latitude half-height', () => {
    const lat = 60;
    const lng = 10;
    const [, , east, north] = getFixedSizeBBoxBounds(lat, lng);

    const halfWidthDeg = east - lng;
    const halfHeightDeg = north - lat;

    // cos(60deg) = 0.5, so the geodesic circle needs twice the longitude degree-width
    expect(halfWidthDeg / halfHeightDeg).toBeCloseTo(1 / Math.cos((lat * Math.PI) / 180), 5);
    expect(halfWidthDeg).toBeGreaterThan(halfHeightDeg);
  });

  test('custom sizeMeters scales the box proportionally', () => {
    const lat = 45;
    const lng = 20;
    const [, , baseEast, baseNorth] = getFixedSizeBBoxBounds(lat, lng, 1);
    const [, , scaledEast, scaledNorth] = getFixedSizeBBoxBounds(lat, lng, 10);

    const baseHalfWidth = baseEast - lng;
    const baseHalfHeight = baseNorth - lat;
    const scaledHalfWidth = scaledEast - lng;
    const scaledHalfHeight = scaledNorth - lat;

    expect(scaledHalfWidth).toBeCloseTo(baseHalfWidth * 10, 9);
    expect(scaledHalfHeight).toBeCloseTo(baseHalfHeight * 10, 9);
  });

  test('stays finite exactly at the pole, where the old flat cos(lat) approximation divided by zero', () => {
    const bounds = getFixedSizeBBoxBounds(90, 0);

    expect(bounds.every((value) => Number.isFinite(value))).toBe(true);
  });

  test('returns a bbox usable by @turf/bbox-polygon to build a closed Polygon', () => {
    const lat = 30;
    const lng = -15;
    const bounds = getFixedSizeBBoxBounds(lat, lng, 5);
    const polygon = bboxPolygon(bounds).geometry;

    expect(polygon.type).toBe('Polygon');
    const ring = polygon.coordinates[0];
    expect(ring).toHaveLength(5);
    expect(ring[0]).toEqual(ring[4]);
  });
});

describe('isValidGeometry', () => {
  const cleanRing = [
    [26.2765694251, 55.1274218391],
    [26.2977102716, 55.1341147918],
    [26.3057794057, 55.1370870286],
    [26.3200126723, 55.1375103731],
    [26.3206096411, 55.1465688942],
    [26.3444764444, 55.1497728036],
    [26.3579356983, 55.1539638666],
    [26.3795192673, 55.1504602971],
    [26.3856471683, 55.1489724417],
    [26.3856471683, 55.1112277031],
    [26.2853665822, 55.1100699825],
    [26.2765694251, 55.1274218391],
  ];

  test('rejects a double-closed (degenerate) Polygon ring', () => {
    const ring = [...cleanRing, [26.2765694251, 55.1274218391]]; // duplicate closing vertex
    expect(isValidGeometry({ type: 'Polygon', coordinates: [ring] })).toBe(false);
  });

  test('accepts a clean Polygon ring', () => {
    expect(isValidGeometry({ type: 'Polygon', coordinates: [cleanRing] })).toBe(true);
  });

  test('accepts a valid LineString and Point', () => {
    expect(
      isValidGeometry({
        type: 'LineString',
        coordinates: [
          [0, 0],
          [1, 1],
        ],
      }),
    ).toBe(true);
    expect(isValidGeometry({ type: 'Point', coordinates: [0, 0] })).toBe(true);
  });

  test.each([null, undefined, {}, { type: 'Foo' }])('rejects non-geometry input: %p', (input) => {
    expect(isValidGeometry(input)).toBe(false);
  });

  test('handles GeometryCollection recursively', () => {
    const validMember = { type: 'Polygon', coordinates: [cleanRing] };
    const invalidMember = {
      type: 'Polygon',
      coordinates: [[...cleanRing, [26.2765694251, 55.1274218391]]],
    };
    expect(isValidGeometry({ type: 'GeometryCollection', geometries: [validMember] })).toBe(true);
    expect(isValidGeometry({ type: 'GeometryCollection', geometries: [validMember, invalidMember] })).toBe(
      false,
    );
    expect(isValidGeometry({ type: 'GeometryCollection', geometries: [] })).toBe(false);
  });
});

describe('getPolygonDefect', () => {
  const cleanRing = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
    [0, 0],
  ];

  test('returns null for a valid Polygon', () => {
    expect(getPolygonDefect({ type: 'Polygon', coordinates: [cleanRing] })).toBeNull();
  });

  test('detects an unclosed ring', () => {
    const unclosed = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    expect(getPolygonDefect({ type: 'Polygon', coordinates: [unclosed] })).toBe('UNCLOSED_RING');
  });

  test('detects too few points', () => {
    const tooFew = [
      [0, 0],
      [1, 1],
      [0, 0],
    ];
    expect(getPolygonDefect({ type: 'Polygon', coordinates: [tooFew] })).toBe('TOO_FEW_POINTS');
  });

  test('detects duplicate consecutive vertices (double-closed ring)', () => {
    const doubleClosed = [...cleanRing, [0, 0]];
    expect(getPolygonDefect({ type: 'Polygon', coordinates: [doubleClosed] })).toBe('DUPLICATE_VERTICES');
  });

  test('reports the defect of an invalid member in a MultiPolygon', () => {
    const doubleClosed = [...cleanRing, [0, 0]];
    expect(getPolygonDefect({ type: 'MultiPolygon', coordinates: [[cleanRing], [doubleClosed]] })).toBe(
      'DUPLICATE_VERTICES',
    );
  });

  test('returns null for a self-touching ring (no deterministic defect)', () => {
    const selfTouching = [
      [0, 0],
      [4, 0],
      [4, 4],
      [2, 2],
      [0, 4],
      [2, 2],
      [0, 0],
    ];
    expect(getPolygonDefect({ type: 'Polygon', coordinates: [selfTouching] })).toBeNull();
  });

  test('returns null for non-polygon types and nullish input', () => {
    expect(getPolygonDefect({ type: 'LineString', coordinates: cleanRing })).toBeNull();
    expect(getPolygonDefect(null)).toBeNull();
    expect(getPolygonDefect(undefined)).toBeNull();
  });
});

describe('parseSessionAoi', () => {
  const geometry = {
    type: 'Polygon',
    coordinates: [
      [
        [20, 10],
        [40, 10],
        [40, 30],
        [20, 30],
        [20, 10],
      ],
    ],
  };
  const expectedBounds = { south: 10, west: 20, north: 30, east: 40 };

  test('restores the plain bounds shape', () => {
    const raw = JSON.stringify({ geometry, bounds: expectedBounds });
    expect(parseSessionAoi(raw)).toEqual({ geometry, bounds: expectedBounds });
  });

  test('restores the legacy {_southWest, _northEast} bounds shape', () => {
    const raw = JSON.stringify({
      geometry,
      bounds: { _southWest: { lat: 10, lng: 20 }, _northEast: { lat: 30, lng: 40 } },
    });
    expect(parseSessionAoi(raw)).toEqual({ geometry, bounds: expectedBounds });
  });

  test.each([
    ['missing', undefined],
    ['corrupt', { foo: 'bar' }],
  ])('rebuilds %s bounds from the geometry', (_label, bounds) => {
    const raw = JSON.stringify({ geometry, bounds });
    expect(parseSessionAoi(raw)).toEqual({ geometry, bounds: expectedBounds });
  });

  test.each([
    ['null', null],
    ['invalid JSON', '{not json'],
    ['no geometry', JSON.stringify({ bounds: expectedBounds })],
    [
      'an unclosed polygon ring',
      JSON.stringify({
        geometry: {
          type: 'Polygon',
          coordinates: [
            [
              [20, 10],
              [40, 10],
              [40, 30],
            ],
          ],
        },
        bounds: expectedBounds,
      }),
    ],
  ])('returns null for %s', (_label, raw) => {
    expect(parseSessionAoi(raw)).toBeNull();
  });
});
