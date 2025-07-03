interface Nip07Provider {
  getPublicKey(): Promise<string>;
  signEvent(event: { created_at: number, kind: number, tags: string[][], content: string }): Promise<{ sig: string }>;
  getRelays?(): Promise<{ [url: string]: { read: boolean, write: boolean } }>;
}

declare global {
  interface Window {
    nostr?: Nip07Provider
  }
} 