import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

export class AppStore {
  constructor(filePath = path.join(process.cwd(), 'data', 'app-data.json')) {
    this.filePath = filePath;
    this.dir = path.dirname(filePath);
    this.data = this.load();
  }

  load() {
    if (!existsSync(this.filePath)) {
      mkdirSync(this.dir, { recursive: true });
      const initial = { profile: null, events: [], listings: [] };
      writeFileSync(this.filePath, JSON.stringify(initial, null, 2));
      return initial;
    }

    try {
      return JSON.parse(readFileSync(this.filePath, 'utf8'));
    } catch (error) {
      return { profile: null, events: [], listings: [] };
    }
  }

  save() {
    mkdirSync(this.dir, { recursive: true });
    writeFileSync(this.filePath, JSON.stringify(this.data, null, 2));
  }

  saveProfile(profile) {
    this.data.profile = { id: 'profile-1', ...profile, updatedAt: new Date().toISOString() };
    this.save();
    return this.data.profile;
  }

  getProfile() {
    return this.data.profile;
  }

  createEvent(event) {
    const record = {
      id: `event-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...event,
    };
    this.data.events.unshift(record);
    this.save();
    return record;
  }

  getEvents() {
    return this.data.events;
  }

  createListing(listing) {
    const commission = Number(listing.salePrice || 0) * 0.05;
    const record = {
      id: `listing-${Date.now()}`,
      createdAt: new Date().toISOString(),
      commission,
      ...listing,
    };
    this.data.listings.unshift(record);
    this.save();
    return record;
  }

  getListings() {
    return this.data.listings;
  }
}
