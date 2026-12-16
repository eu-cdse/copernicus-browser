import { t } from 'ttag';

export const CCM_VHR_IMAGE_2018_BANDS = [
  {
    name: 'B1',
    sampleType: 'UINT16',
    getDescription: () => t`B1 band`,
    color: '',
  },
  {
    name: 'B2',
    sampleType: 'UINT16',
    getDescription: () => t`B2 band`,
    color: '',
  },
  {
    name: 'B3',
    sampleType: 'UINT16',
    getDescription: () => t`B3 band`,
    color: '',
  },
  {
    name: 'B4',
    sampleType: 'UINT16',
    getDescription: () => t`B4 band`,
    color: '',
  },
];

export const CCM_VHR_IMAGE_2021_BANDS = [
  {
    name: 'B1',
    sampleType: 'UINT16',
    getDescription: () => t`B1 band`,
    color: '',
  },
  {
    name: 'B2',
    sampleType: 'UINT16',
    getDescription: () => t`B2 band`,
    color: '',
  },
  {
    name: 'B3',
    sampleType: 'UINT16',
    getDescription: () => t`B3 band`,
    color: '',
  },
  {
    name: 'B4',
    sampleType: 'UINT16',
    getDescription: () => t`B4 band`,
    color: '',
  },
];

export const CCM_VHR_IMAGE_2024_BANDS = [
  {
    name: 'B1',
    sampleType: 'UINT16',
    getDescription: () => t`B1 band`,
    color: '',
  },
  {
    name: 'B2',
    sampleType: 'UINT16',
    getDescription: () => t`B2 band`,
    color: '',
  },
  {
    name: 'B3',
    sampleType: 'UINT16',
    getDescription: () => t`B3 band`,
    color: '',
  },
  {
    name: 'B4',
    sampleType: 'UINT16',
    getDescription: () => t`B4 band`,
    color: '',
  },
];

export const CCM_VHR_IMAGE_2024_MOSAIC_BANDS = [
  {
    name: 'Red',
    sampleType: 'UINT8',
    getDescription: () => t`Red band`,
    color: '',
  },
  {
    name: 'Green',
    sampleType: 'UINT8',
    getDescription: () => t`Green band`,
    color: '',
  },
  {
    name: 'Blue',
    sampleType: 'UINT8',
    getDescription: () => t`Blue band`,
    color: '',
  },
  {
    name: 'Grey',
    sampleType: 'UINT8',
    getDescription: () => t`Grey band`,
    color: '',
  },
];

export const CCM_MR_THERMAL_LST_BANDS = [
  {
    name: 'V100',
    sampleType: 'UINT16',
    getDescription: () => t`Land Surface Temperature (K × 100)`,
    color: '',
  },
];

// Kuva Space airborne (HySpex) band names carry the original sensor band number and the band
// centre wavelength, e.g. `B90_669nm` is sensor band 90 at 669 nm.
const CCM_HR_HYPERSPECTRAL_AIRBORNE_BAND_NAMES = [
  'B1_411nm',
  'B17_457nm',
  'B21_469nm',
  'B33_504nm',
  'B46_541nm',
  'B49_550nm',
  'B66_600nm',
  'B82_646nm',
  'B90_669nm',
  'B98_693nm',
  'B114_739nm',
  'B130_786nm',
  'B146_832nm',
  'B162_879nm',
  'B178_925nm',
  'B194_1045nm',
  'B210_1209nm',
  'B227_1475nm',
  'B243_1639nm',
  'B259_1802nm',
  'B275_2120nm',
  'B291_2283nm',
  'B307_2447nm',
];

export const CCM_HR_HYPERSPECTRAL_AIRBORNE_BANDS = CCM_HR_HYPERSPECTRAL_AIRBORNE_BAND_NAMES.map((name) => {
  const [, bandNumber, wavelength] = name.match(/^B(\d+)_(\d+)nm$/);
  return {
    name,
    sampleType: 'INT16',
    getDescription: () => t`Band ${bandNumber} (${wavelength} nm)`,
    color: '',
  };
});

export const CCM_HR_HYPERSPECTRAL_HYPERFIELD_BANDS = Array.from({ length: 22 }, (_, i) => {
  const bandNumber = i + 1;
  return {
    name: `B${String(bandNumber).padStart(2, '0')}`,
    sampleType: 'FLOAT32',
    getDescription: () => t`Band ${bandNumber}`,
    color: '',
  };
});

export const CCM_HR_LANDCOVER_BANDS = [
  {
    name: 'land_cover',
    // Stored as float, but it only holds integer class values (10-90, 255 = clouds). Declared as
    // UINT8 so a raw-band integer TIFF download keeps the class values instead of scaling them.
    sampleType: 'UINT8',
    getDescription: () => t`Land cover class`,
    color: '',
  },
];
