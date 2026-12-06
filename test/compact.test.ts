import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  POLLUTANT_THRESHOLDS as T,
  calcThreshold,
  pickHighestOutOfGood,
} from '../src/helpers.js';

describe('pickHighestOutOfGood', () => {
  it('returns null when all pollutants are in GOOD range or null', () => {
    const result = pickHighestOutOfGood([
      { name: 'PM2.5', value: 5, unit: 'µg/m³', good: T.pm25.good, high: T.pm25.high, threshold: calcThreshold(5, T.pm25.good, T.pm25.mod, T.pm25.high) },
      { name: 'CO₂', value: 600, unit: 'ppm', good: T.co2.good, high: T.co2.high, threshold: calcThreshold(600, T.co2.good, T.co2.mod, T.co2.high) },
      { name: 'VOC', value: null, unit: 'index', good: T.voc_index.good, high: T.voc_index.high, threshold: calcThreshold(null, T.voc_index.good, T.voc_index.mod, T.voc_index.high) },
    ]);
    assert.equal(result, null);
  });

  it('picks the higher severity band (V.HIGH > HIGH > MOD)', () => {
    const result = pickHighestOutOfGood([
      { name: 'PM2.5', value: 20, unit: 'µg/m³', good: T.pm25.good, high: T.pm25.high, threshold: calcThreshold(20, T.pm25.good, T.pm25.mod, T.pm25.high) }, // MOD
      { name: 'CO₂', value: 1500, unit: 'ppm', good: T.co2.good, high: T.co2.high, threshold: calcThreshold(1500, T.co2.good, T.co2.mod, T.co2.high) },     // HIGH
      { name: 'PM10', value: 100, unit: 'µg/m³', good: T.pm10.good, high: T.pm10.high, threshold: calcThreshold(100, T.pm10.good, T.pm10.mod, T.pm10.high) }, // MOD
    ]);
    assert.equal(result?.name, 'CO₂');
    assert.equal(result?.threshold.label, 'HIGH');
  });

  it('picks V.HIGH over HIGH and MOD', () => {
    const result = pickHighestOutOfGood([
      { name: 'CO₂', value: 1500, unit: 'ppm', good: T.co2.good, high: T.co2.high, threshold: calcThreshold(1500, T.co2.good, T.co2.mod, T.co2.high) },        // HIGH
      { name: 'PM2.5', value: 90, unit: 'µg/m³', good: T.pm25.good, high: T.pm25.high, threshold: calcThreshold(90, T.pm25.good, T.pm25.mod, T.pm25.high) },   // V.HIGH
      { name: 'PM10', value: 100, unit: 'µg/m³', good: T.pm10.good, high: T.pm10.high, threshold: calcThreshold(100, T.pm10.good, T.pm10.mod, T.pm10.high) }, // MOD
    ]);
    assert.equal(result?.name, 'PM2.5');
    assert.equal(result?.threshold.label, 'V.HIGH');
  });

  it('breaks ties within the same severity band by normalized exceedance above good', () => {
    const result = pickHighestOutOfGood([
      // PM2.5: good=12, mod=35, high=75 -> 40 is HIGH, exceedance = (40-12)/(75-12) = 0.444
      { name: 'PM2.5', value: 40, unit: 'µg/m³', good: T.pm25.good, high: T.pm25.high, threshold: calcThreshold(40, T.pm25.good, T.pm25.mod, T.pm25.high) },
      // CO2: good=800, mod=1200, high=2000 -> 1900 is HIGH, exceedance = (1900-800)/(2000-800) = 0.917
      { name: 'CO₂', value: 1900, unit: 'ppm', good: T.co2.good, high: T.co2.high, threshold: calcThreshold(1900, T.co2.good, T.co2.mod, T.co2.high) },
    ]);
    assert.equal(result?.name, 'CO₂');
  });
});
