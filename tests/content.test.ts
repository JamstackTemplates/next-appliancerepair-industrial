import assert from 'node:assert/strict';
import { test } from 'node:test';
import { appliances, notServiced } from '../content/appliances.ts';
import { brands, brandsForAppliance } from '../content/brands.ts';
import { business } from '../content/business.ts';
import { buildWorkedExample, charges, workedExample, zones } from '../content/fees.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const URL_SAFE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function assertUniqueIds(items: readonly { id: string }[], collection: string) {
  const seen = new Set<string>();
  for (const item of items) {
    assert.match(item.id, URL_SAFE_ID, `${collection}: "${item.id}" must be a lowercase URL-safe ID`);
    assert.ok(!seen.has(item.id), `${collection}: duplicate ID "${item.id}"`);
    seen.add(item.id);
  }
}

test('business content has actionable required fields and valid hours', () => {
  for (const key of ['name', 'wordmark', 'stamp', 'tagline', 'introduction', 'email', 'phone', 'landmark', 'mapQuery'] as const) {
    assert.ok(business[key].trim(), `business.${key}: required`);
  }
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  assert.ok(business.enquiries.title.trim(), 'business.enquiries.title: required');
  assert.ok(business.enquiries.introduction.trim(), 'business.enquiries.introduction: required');
  assert.ok(business.enquiries.usefulToInclude.length >= 5, 'business.enquiries.usefulToInclude: include message guidance');
  for (const tip of business.enquiries.usefulToInclude) {
    assert.ok(tip.trim(), 'business.enquiries.usefulToInclude: empty tip');
  }
  assert.doesNotThrow(() => validateHours(business.hours));
});

test('appliances have unique URL-safe IDs, short dial labels, faults and valid hotspots', () => {
  assert.equal(appliances.length, 8, 'appliances: expected 8 appliances for the brass dial');
  assertUniqueIds(appliances, 'appliances');
  assertUniqueIds(notServiced, 'notServiced');

  for (const appliance of appliances) {
    assert.ok(appliance.name.trim(), `appliance "${appliance.id}": name is required`);
    assert.ok(
      appliance.shortName.trim().length > 0 && appliance.shortName.length <= 10,
      `appliance "${appliance.id}": shortName "${appliance.shortName}" must be 1-10 characters`,
    );
    assert.ok(
      appliance.commonFaults.length >= 3 && appliance.commonFaults.length <= 5,
      `appliance "${appliance.id}": expected 3-5 commonFaults`,
    );
    for (const fault of appliance.commonFaults) {
      assert.ok(fault.trim(), `appliance "${appliance.id}": empty commonFault`);
    }
    assert.ok(appliance.plate.where.trim(), `appliance "${appliance.id}": plate.where is required`);
    assert.ok(appliance.plate.steps.length >= 2, `appliance "${appliance.id}": plate.steps needs at least 2 steps`);
    const { x, y } = appliance.plate.hotspot;
    assert.ok(Number.isFinite(x) && x >= 0 && x <= 100, `appliance "${appliance.id}": hotspot.x (${x}) must be 0-100`);
    assert.ok(Number.isFinite(y) && y >= 0 && y <= 100, `appliance "${appliance.id}": hotspot.y (${y}) must be 0-100`);
    assert.ok(appliance.plate.sampleModel.trim(), `appliance "${appliance.id}": sampleModel is required`);
    assert.ok(appliance.plate.sampleSerial.trim(), `appliance "${appliance.id}": sampleSerial is required`);
  }

  for (const item of notServiced) {
    assert.ok(item.name.trim(), `notServiced "${item.id}": name is required`);
    assert.ok(item.reason.trim(), `notServiced "${item.id}": reason is required`);
  }
});

test('brands have unique IDs, valid appliance references, and notes for limited support', () => {
  assert.equal(brands.length, 14, 'brands: expected 14 brands');
  assertUniqueIds(brands, 'brands');
  const validApplianceIds = new Set(appliances.map(a => a.id));

  for (const brand of brands) {
    assert.ok(brand.name.trim(), `brand "${brand.id}": name is required`);
    assert.ok(brand.appliances.length > 0, `brand "${brand.id}": must list at least one appliance`);
    const seen = new Set<string>();
    for (const appId of brand.appliances) {
      assert.ok(
        validApplianceIds.has(appId),
        `brand "${brand.id}": references unknown appliance "${appId}"`,
      );
      assert.ok(!seen.has(appId), `brand "${brand.id}": duplicate appliance "${appId}"`);
      seen.add(appId);
    }
    if (brand.support === 'limited') {
      assert.ok(brand.note && brand.note.trim().length > 0, `brand "${brand.id}": limited support requires a non-empty note`);
    }
  }

  assert.equal(brandsForAppliance('dishwasher').length, 11, 'expected 11 brands servicing dishwashers');
  assert.equal(brandsForAppliance('top-load-washer').length, 8, 'expected 8 brands servicing top-load washers');
});

test('fees, zones and charges have unique IDs, whole-dollar prices, unique areas and computed worked example', () => {
  assertUniqueIds(zones, 'zones');
  assertUniqueIds(charges, 'charges');

  const seenAreas = new Map<string, string>();
  for (const zone of zones) {
    assert.ok(zone.name.trim(), `zone "${zone.id}": name is required`);
    assert.ok(
      Number.isInteger(zone.callOut) && zone.callOut >= 0,
      `zone "${zone.id}": callOut (${zone.callOut}) must be a non-negative whole dollar`,
    );
    assert.ok(zone.areas.length > 0, `zone "${zone.id}": must list at least one area`);
    for (const area of zone.areas) {
      const normalized = area.trim().toLowerCase();
      assert.ok(normalized, `zone "${zone.id}": empty area`);
      assert.ok(
        !seenAreas.has(normalized),
        `zone "${zone.id}": duplicate area "${area}" (already in "${seenAreas.get(normalized)}")`,
      );
      seenAreas.set(normalized, zone.id);
    }
  }

  for (const charge of charges) {
    assert.ok(charge.label.trim(), `charge "${charge.id}": label is required`);
    assert.ok(charge.unit.trim(), `charge "${charge.id}": unit is required`);
    assert.ok(charge.note.trim(), `charge "${charge.id}": note is required`);
    if (charge.amount !== null) {
      assert.ok(
        Number.isInteger(charge.amount) && charge.amount >= 0,
        `charge "${charge.id}": amount (${charge.amount}) must be a non-negative whole dollar`,
      );
    }
  }

  // Worked example total is computed from fee data and equals $199 with shipped values
  const expectedSum = workedExample.lines.reduce((sum, line) => sum + line.amount, 0);
  assert.equal(workedExample.total, expectedSum, 'workedExample.total must equal sum of its lines');
  assert.equal(workedExample.total, 199, 'workedExample.total should be $199 with shipped fee data');

  // Verify recomputation when fee data changes (not hard-coded)
  const altered = buildWorkedExample(
    zones.map(z => (z.id === 'zone-2' ? { ...z, callOut: 109 } : z)),
    charges.map(c => (c.id === 'labour' ? { ...c, amount: 40 } : c)),
  );
  assert.equal(altered.total, 109 + 2 * 40 + 28, 'buildWorkedExample must derive total from fee inputs');
});

test('structured data is HomeAndConstructionBusiness derived from content without street address', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'HomeAndConstructionBusiness');
  assert.equal(schema.name, business.name);
  assert.equal(schema.email, business.email);
  assert.equal(schema.telephone, business.phone);
  assert.equal('address' in schema, false, 'schema must not include a street address');
  assert.equal(schema.openingHoursSpecification.length, 6, 'Monday-Saturday should be emitted as 6 open days');
  assert.equal(
    schema.areaServed.length,
    zones.reduce((sum, z) => sum + z.areas.length, 0),
    'areaServed must derive from all zone areas',
  );
  assert.equal(schema.hasOfferCatalog.itemListElement.length, appliances.length);
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});
