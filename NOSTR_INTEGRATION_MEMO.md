### **MEMORANDUM**

**TO:** Project Strider Team
**FROM:** VibeStorm
**DATE:** 2025-07-02
**SUBJECT:** Feature Proposal: Nostr-Powered Ride Coordination & Budgeting

### 1. The Big Idea

This memo outlines a feature for the Strider Companion App that allows users to organize group rides, set a budget, and collect payments directly through Nostr using Zaps. This moves the app from a simple utility to a full-fledged community coordination tool.

**User Story:** An organizer wants to set up a group ride for Saturday at 10 AM. They decide a **15,000 sat** buy-in will cover lunch and drinks for each rider. They use the Strider app to create the event, and participants can see the details and pay their share instantly with a Zap.

### 2. Core Nostr Concepts Involved

To make this work, we'll use a combination of established Nostr standards (NIPs):

*   **Public Ride Event (NIP-01 & NIP-10):** The organizer will publish a public `kind:1` note announcing the ride. This note will act as the root event for all related interactions.
*   **Structured Event Data (Custom Tags):** We'll define a set of custom tags within the main event note to make it machine-readable. For example:
    *   `#title`: "Saturday Morning Ride"
    *   `#start_time`: "1751488800" (Unix timestamp for Sat, 02 Jul 2025 10:00:00 GMT)
    *   `#buy_in_sats`: "15000"
    *   `#description`: "15,000 sats gets you lunch and some drinks on the way."
*   **Payments (NIP-57 Zaps):** This is the core of the payment system. Participants will "Zap" the main ride event note. The app will generate a NIP-57 compliant Zap request, allowing users to pay the 15,000 sats from any modern Lightning wallet.
*   **RSVPs & Sign-ups:** A simple reply (`kind:1`) to the main ride event note can serve as a public RSVP. This creates a thread of everyone who is attending.

### 3. Step-by-Step User Flow

#### As an Organizer:
1.  **Create Ride:** In the Strider app, they'll go to a "Create Ride" section.
2.  **Fill Form:** They'll fill out a simple form with the details (Title, Time, Description, and the "Buy-in" amount in sats).
3.  **Publish:** The app will publish the specially-tagged `kind:1` event to the Nostr network. The organizer's Nostr profile **must** have a Lightning Address (LUD-16) configured for Zaps to work.
4.  **Monitor Dashboard:** The app will provide a special view of the ride event, showing a live list of who has RSVP'd and who has Zapped their payment, along with a running total of the sats collected.

#### As a Participant:
1.  **Discover Ride:** They'll see the ride announcement note in their feed within the Strider app.
2.  **View Details:** They tap the note to see all the structured details: time, buy-in amount, who else is going.
3.  **Join & Pay:** They hit a "Join & Zap" button. The app presents a Lightning invoice for 15,000 sats.
4.  **Pay Invoice:** They pay the invoice with their preferred wallet (Alby, Mutiny, etc.).
5.  **Confirm:** Once paid, their profile picture appears in the "Paid" list on the event dashboard, and the app can automatically post their RSVP reply.

### 4. Implementation Notes

This feature will be built into the **React Native Companion App**. It does not add any complexity to the **Prototype Zero hardware**.

*   We will need to build the UI for the ride creation form and the event dashboard.
*   The app's Nostr logic will need to be able to parse our custom event tags.
*   The app will need to actively subscribe to Zaps (`kind:9735`) that reference the main ride event's ID to track payments in real-time.

This feature powerfully leverages Nostr for what it does best: creating decentralized, censorship-resistant social and economic coordination. It's a perfect fit for the Strider ethos. 