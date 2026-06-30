import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { AppStore } from '../lib/app-store.js';

test('stores profile, event, and listing data', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'automobile-store-'));
  const store = new AppStore(path.join(dir, 'data.json'));

  const profile = store.saveProfile({ name: 'Ava', handle: '@ava', bio: 'Host' });
  const event = store.createEvent({ title: 'Cars & Coffee', location: 'Harbor', date: '2026-07-01T18:00', description: 'Meetup', profileName: profile.name, profileHandle: profile.handle });
  const listing = store.createListing({ title: 'Lexus IS 300', year: 2018, make: 'Lexus', model: 'IS 300', kilometers: 90000, salePrice: 24000, sellerName: 'Ava' });

  assert.equal(profile.name, 'Ava');
  assert.equal(store.getEvents().length, 1);
  assert.equal(store.getListings().length, 1);
  assert.equal(listing.commission, 1200);

  rmSync(dir, { recursive: true, force: true });
});
