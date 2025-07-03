# 📘 Planning.md – Project Strider

## Project Overview

Strider is a modular, Nostr-powered mesh communication system for motorcyclists, enabling offline voice comms, encrypted ride coordination, and 4G fallback. The system consists of:

* A helmet-mounted Strider device (ESP32-based)
* A mobile companion app (Nostr-powered)
* Bluetooth connection between device and app
* Wi-Fi mesh between devices
* Nostr relays for fallback communication (via 4G)

---

## ✅ MVP Goals

* [ ] Pair riders using Nostr DMs and shared secret
* [ ] Wi-Fi mesh audio comms between nearby riders
* [ ] Bluetooth control from Strider device to phone
* [ ] Push-to-talk, music control, emergency alert
* [ ] Nostr DM fallback when mesh breaks
* [ ] Record rides with onboard camera to SD card
* [ ] Waterproof enclosure with USB-C for all I/O

---

## 🔄 Communication Flow

### 1. Pairing Riders (Before Ride)

* Rider A sends a ride request (Nostr DM) with random session ID.
* Rider B receives and accepts via "Join Ride".
* Both devices derive a shared encryption key based on hashed request + accept.
* This key is used for mesh + fallback encryption.

### 2. Device ↔️ App

* Device connects via **Bluetooth** to rider's phone.
* App routes audio and listens to control signals:

  * Short press x2: Play/pause music
  * Long press: Push-to-talk voice
  * Emergency button: Sends alert DM to trusted WOT contacts

### 3. Rider ↔️ Rider (Offline Comms)

* ESP32 Wi-Fi mesh transmits voice packets using low-latency protocol.
* Devices use external and internal mics (for noise canceling)
* Riders within mesh range (up to 1km depending on antenna) can talk in real-time.

### 4. Fallback to 4G (via App)

* If a rider drops out of mesh:

  * App detects loss of signal
  * Sends Nostr DM voice clip or text to other rider
  * Receiving app forwards via Bluetooth to Strider device

### 5. Emergency Alert

* Pressing the emergency button:

  * Triggers a Nostr event with encrypted location + context
  * Only WOT-trusted npubs can decrypt
  * Compatible with external Nostr safety systems

---

## 🎧 Audio & Controls

* Dual mic system: helmet + casing
* Voice activation (ZCR + volume threshold)
* Button control via Bluetooth:

  * Play/Pause
  * Next/Previous track
  * Push-to-talk
  * Emergency

---

## 🔌 Hardware Summary

* ESP32 main board
* USB-C for charging, audio I/O, data
* Micro SD for onboard camera
* Waterproof 3D-printed casing
* Buttons x4
* Microphone(s), speaker/earbud support

---

## 🛠️ Development Stack

* **Firmware:** ESP-IDF or Arduino framework for ESP32
* **App:** React Native + Nostr SDK (DM + event handling)
* **Voice:** ESP-ADF (audio framework), Opus codec
* **Relay:** Nostr protocol via `nostr-tools`

---

## 🧪 Testing Plan

* Simulate pairing with test npubs
* Mesh range testing with ESP32 + antennas
* Emergency button integration with Nostr WOT
* Audio clarity in noisy environments
* Waterproof tests for casing

---

## ✍️ Next Steps

1. Design 3D-printed casing and button layout
2. Prototype ESP32 board + mic/speaker circuit
3. Build pairing UI and DM logic in app
4. Set up mesh transmission test
5. Develop emergency fallback with mock WOT

---

Let me know when you're ready for Build.md or circuit schematics.

---
## Interaction 1: 2025-07-02 11:00

**User Input:**
> @planning.md 
> the idea is to build a nostr enabeled rider communication device

**VibeStorm Response Summary:**
Acknowledged the detailed "Project Strider" plan from `planning.md`. Asked clarifying questions to refine the focus for the LLD, specifically about:
1. The initial core feature to prioritize (mesh comms vs. Nostr pairing). msesh coms, nostr dm to validate users(mabe)
2. Whether to focus on the mobile app's LLD first and if it should have a "normie-friendly" UX. mobile apop as mvp, should be easy intuitive and just act as relays every phone is a arelay that will extent range of messages
3. The meaning of the "modular" aspect of the system. the system will be open sour and integrate other nostr projects like a safe allert app that my friend is working on will will be an emergecy service nostr client where tap here to send distress signal to wot


**Decisions Made:**
*   Pending user feedback.

**Steps Explained:**
*   Initiated the refinement phase of the Vibe Coding Cycle by asking targeted questions based on the provided `planning.md`.

---
## Interaction 2: 2025-07-02 11:05

**User Input Summary:**
User responded to initial questions, clarifying the MVP direction:
1.  **Core Feature:** Prioritize mesh comms. Nostr DMs for user validation is a possibility.
2.  **Focus:** The MVP is a mobile app. It should be intuitive and act as a relay, with each phone extending the network's range.
3.  **Modularity:** The system will be open source to allow integration with other Nostr projects, like a friend's emergency alert app.

**VibeStorm Response Summary:**
Acknowledged the major pivot from a hardware-centric (ESP32) mesh to a software-based (phone-to-phone) mesh network for the MVP. Pointed out this deviation from the original `planning.md` and asked for further clarification to refine the new concept:
1.  Are we relaying real-time voice or text messages through the mesh?
2.  Should we consider the ESP32 hardware idea to be on hold for now?
3.  What technology should be used for the phone-to-phone connection (e.g., Bluetooth, Wi-Fi Direct)?

**Decisions Made:**
*   The MVP is a mobile-first, software-based mesh network app.
*   The app will be "normie-friendly" and open source.
*   The original hardware (ESP32) concept is potentially deferred.

**Steps Explained:**
*   Highlighted the significant pivot in strategy (software vs. hardware mesh).
*   Asked targeted questions to define the core mechanics of the new mobile app concept before creating an LLD.

---
## Interaction 3: 2025-07-02 11:10

**User Input Summary:**
User specified the communication should be real-time voice. They also introduced a global communication aspect, where riders could connect over 4G/5G/satellite via Nostr, enabling chats between continents (e.g., Europe to Australia).

**VibeStorm Response Summary:**
Acknowledged the expanded vision. Proactively identified and explained the significant technical challenges associated with both real-time voice over a mobile-only mesh and streaming live voice through public Nostr relays. To manage these challenges, proposed a more robust, phased MVP approach:
1.  **Walkie-Talkie Style:** Start with "push-to-talk" asynchronous voice messages instead of a continuous live stream for better reliability.
2.  **Global Chat via WebRTC:** Use Nostr to *negotiate* a direct, private peer-to-peer connection (using WebRTC) for global chat, avoiding the pitfalls of streaming audio through relays.
3.  **Defer Local Mesh:** Suggested temporarily deferring the complex local offline mesh to focus on creating a solid global communication experience first.

**Decisions Made:**
*   The vision now includes both local mesh and global real-time voice communication.
*   The technical feasibility of the proposed implementation is under discussion.

**Steps Explained:**
*   Challenged the technical assumptions of the user's request in a constructive way.
*   Educated the user on the limitations of mobile OSes for mesh networking and the unsuitability of Nostr relays for voice streaming.
*   Offered a concrete, technically viable, phased alternative to build towards the user's ultimate goal.

---
## Interaction 4: 2025-07-02 11:15

**User Input Summary:**
User confirmed the "voice message" approach, but with a preference for automatic voice detection (VAD). They acknowledged the need for a private relay. They re-emphasized the dual goals: local mesh communication (riders, passenger) and the unique "boundless" global communication.

**VibeStorm Response Summary:**
Synthesized all user feedback into a final, unified, two-phase plan before creating the LLD.
1.  **Phase 1 (MVP): The Global "Buddy" System.** Build a Progressive Web App (PWA) using Vite/React/TS. Users log in with Nostr and use Nostr DMs to negotiate a direct, peer-to-peer WebRTC connection for voice chat. Voice Activity Detection (VAD) will provide a hands-free experience.
2.  **Phase 2: The Local Mesh.** After the global system is working, tackle the more complex offline mesh, researching the best web technologies (like Web Bluetooth) available at that time for PWA-based local communication.

**Decisions Made:**
*   The communication method is confirmed: Voice Activity Detected (VAD) audio messages.
*   The need for a private relay for reliable signaling is confirmed.
*   The project will proceed as a PWA built with Vite/React/TS.
*   The development will be phased, starting with the global WebRTC-based chat (Phase 1) and then moving to the local mesh (Phase 2).

**Steps Explained:**
*   Presented a final, concrete plan for user confirmation before LLD generation.
*   Clearly defined the scope of the MVP (Phase 1).
*   Managed expectations by highlighting the technical challenges of Phase 2 (local mesh in a PWA) and positioning it as a subsequent step.
*   Requested final user confirmation to proceed with generating the `Build.md`.

---
## Interaction 5: 2025-07-02 11:20

**User Input Summary:**
User suggested investigating existing Nostr projects that might be relevant: Amber (remote signer), Citrine (relay on a phone), and Tollgate (mesh network). Suggested searching GitHub for faster results.

**VibeStorm Response Summary:**
Conducted GitHub searches and analyzed the suggested projects.
1.  **Amber:** Confirmed it's a NIP-46 remote signer for Android, which is a major UX/security improvement for logins. Agreed to make it the primary authentication method.
2.  **Citrine:** Did not find a specific mature project, so the plan to use a standard private relay for the MVP remains the most robust choice.
3.  **Tollgate:** Did not find this specific project, but found related hardware-based mesh projects (`nostrmesh`, `nostrastic`). This discovery reinforced the decision to separate the local mesh into a future hardware-focused phase (Phase 2).

Synthesized these findings into a final, refined plan:
*   **Phase 1 (MVP):** A Progressive Web App (PWA) for global voice chat using **NIP-46 (Amber) for login** and **WebRTC for communication**, negotiated via a private Nostr relay.
*   **Phase 2:** A dedicated hardware solution for the local mesh, inspired by projects like `nostrmesh`.

**Decisions Made:**
*   **Authentication:** NIP-46 (e.g., Amber) is now the primary login method for the MVP.
*   **Phase 1 (PWA):** The plan is finalized. Scope is global chat via WebRTC.
*   **Phase 2 (Hardware):** The direction is confirmed to be a dedicated hardware device, deferring the complex PWA-based mesh.

**Steps Explained:**
*   Acted on user's suggestion to research existing solutions.
*   Integrated findings into the LLD plan, specifically upgrading the authentication method.
*   Used research to validate the two-phased (PWA then hardware) approach.
*   Requested final confirmation to generate the LLD for Phase 1 in `Build.md`.

---
## Interaction 6: 2025-07-02 11:25

**User Input Summary:**
User provided direct links to the `OpenTollGate/tollgate` and `greenart7c3/Citrine` repositories, correcting VibeStorm's previous search attempt.

**VibeStorm Response Summary:**
Acknowledged the new information and apologized for the incorrect search results.
1.  **Tollgate:** Confirmed the `OpenTollGate/tollgate` project is a perfect, hardware-based (OpenWRT) blueprint for the app's Phase 2, validating the decision to focus on a PWA first.
2.  **Citrine:** The search for the specific `greenart7c3/Citrine` link was unsuccessful, likely due to the project being new, private, or having a conflicting name. While the "relay on a phone" concept is powerful, for the MVP, a standard server-based relay remains the most reliable choice for WebRTC signaling.

Reconfirmed the final two-phase plan and requested the final go-ahead to generate the LLD.

**Decisions Made:**
*   The `OpenTollGate/tollgate` project is now the primary inspiration for the future Phase 2 hardware mesh.
*   The "relay on a phone" concept (`Citrine`) is acknowledged as a future possibility but deferred for the MVP in favor of a more stable, server-based relay for WebRTC signaling.
*   The final plan is locked.

**Steps Explained:**
*   Corrected previous incorrect assumptions based on new, user-provided information.
*   Re-validated the two-phase plan with the corrected information, strengthening the LLD's foundation.
*   Prepared to move from the planning/refinement stage to the LLD generation stage.

---
## Interaction 7: 2025-07-02 11:30

**User Input Summary:**
User provided the correct, direct link to `greenart7c3/Citrine`, confirming it is an open-source "Nostr relay in your phone" project.

**VibeStorm Response Summary:**
Acknowledged and apologized for the repeated search failure. Analyzed the `Citrine` repository and integrated it into the final plan.
1.  **Citrine Confirmed:** It is a full-featured Nostr relay for Android.
2.  **Impact on Plan:** This provides a clear, software-based path for the local mesh concept in Phase 2, specifically for Android users. The PWA could connect to a local Citrine instance, which would handle local comms.
3.  **Final Plan Solidified:**
    *   **Phase 1 (MVP):** Remains a global PWA using a stable server-relay for WebRTC signaling.
    *   **Phase 2 (Local Mesh):** Now has two clear paths for exploration: a hardware route (inspired by Tollgate) and a software route for Android (leveraging Citrine).

**Decisions Made:**
*   The final plan is locked, incorporating all user feedback and research. The project will now proceed to the LLD generation phase.

**Steps Explained:**
*   Confirmed the final piece of the plan based on the user's direct input.
*   Solidified the distinction between the MVP's needs (stable server relay) and Phase 2 possibilities (Citrine, Tollgate).
*   Transitioned from planning to LLD generation.

---
## Interaction 8: 2025-07-02 11:40

**User Input Summary:**
User expressed a strong desire to pivot and prioritize the local mesh network, driven by the goal of creating an affordable DIY hardware alternative to expensive commercial headsets. This invalidated the previously generated LLD for the global PWA.

**VibeStorm Response Summary:**
Acknowledged and fully supported the pivot to a hardware-first approach.
1.  **Confirmed the Pivot:** Explicitly stated that the focus is now the local mesh, not the global PWA.
2.  **Reinforced Technical Path:** Re-iterated that research (`OpenTollGate/tollgate`, `nostrmesh`) points to dedicated hardware (ESP32) and a library like ESP-MESH as the most viable path for a reliable local voice mesh.
3.  **Proposed New Plan:** Outlined a new LLD direction focused on an ESP32-based device for communication, with the companion PWA's role reduced to initial group setup via Nostr DMs.
4.  **Action Item:** Stated that the existing `Build.md` is now incorrect and offered to delete its contents and generate a new, hardware-focused LLD.

**Decisions Made:**
*   **Major Pivot:** The project priority has officially shifted from a global PWA (Phase 1) to a local, hardware-based mesh communicator (New Phase 1).
*   The `Build.md` LLD for the PWA is now obsolete.

**Steps Explained:**
*   Demonstrated adaptability by immediately embracing a major change in project direction.
*   Used prior research to justify and guide the new hardware-first strategy.
*   Clearly explained the implications of the pivot (obsolete LLD) and proposed a concrete path forward (new, hardware-focused LLD).
*   Sought user confirmation before making destructive changes to `Build.md`.

---
## Interaction 9: 2025-07-02 11:50

**User Input Summary:**
The user restated their vision with a highly detailed, final specification for the Strider project. This included a full hardware component list, mobile app requirements, and a clear 8-point summary of the final goal. This new specification effectively superseded all previous brainstorming.

**VibeStorm Response Summary:**
1.  **Acknowledged Final Spec:** Confirmed understanding of the new, detailed plan and accepted it as the definitive source of truth for the project, invalidating all prior LLDs.
2.  **Updated Documentation:** Logged the final specification in `planning.md` and generated a new, comprehensive LLD in `Build.md` to match the user's vision exactly.
3.  **Proposed First Action:** Broke down the complex project into an immediate, actionable first step: building **"Prototype Zero."**
4.  **Created Checklist:** Provided a clear, step-by-step checklist for Prototype Zero, focusing on procuring hardware, setting up the development environment, and proving the core voice-over-mesh link between two ESP32 devices on a breadboard.
5.  **Offered Assistance:** Offered to act as a purchasing assistant to help the user find and order the correct beginner-friendly components to start the build.

**Decisions Made:**
*   The final project specification is now locked per the user's detailed prompt.
*   The project has officially moved from planning to the build phase.
*   The first milestone is **Prototype Zero**, focused on proving the core hardware communication link.

**Steps Explained:**
*   Immediately adapted to the user's new, detailed specification.
*   Translated the user's vision into a final LLD and a concrete, manageable first set of tasks.
*   Clarified the immediate next step (procuring hardware) and offered direct assistance, lowering the barrier to entry for a user without a technical background.
