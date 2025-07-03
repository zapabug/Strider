import { EventStore } from 'applesauce-core';

// This is the single source of truth for all Nostr events in the application.
export const eventStore = new EventStore();

// This file will contain all Nostr-related logic,
// including EventStore, relay management, and signing. 