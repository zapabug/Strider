import { EventFactory } from 'applesauce-factory';

interface RideEventOptions {
  title: string;
  summary: string;
  startTime: number; // unix timestamp
  buyInSats: number;
}

/**
 * Creates a structured event for a group ride, based on NIP-01.
 * This event includes custom tags for coordination and budgeting.
 */
export async function createRideEvent(options: RideEventOptions) {
  const factory = new EventFactory();
  const blueprint = await factory.note(options.title, {
    tags: [
      ['title', options.title],
      ['summary', options.summary],
      ['start_time', options.startTime.toString()],
      ['buy_in_sats', options.buyInSats.toString()],
    ]
  });

  return blueprint;
} 