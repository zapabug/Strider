<!-- The previous LLD for the PWA has been scrapped to align with the new hardware-first priority. A new LLD for the Strider Hardware MVP will be generated. -->

## LLD 3: 2025-07-02 11:55 (Final Specification)

### Project Name & Goal
*   **Project Name:** Project Strider
*   **Final Goal:** Create a helmet communication system that:
    1.  Streams voice locally (via Wi-Fi Mesh)
    2.  Pairs rides via Nostr (global DM-based handshake)
    3.  Shares encrypted alerts only WOT contacts can decrypt
    4.  Allows Bluetooth music control
    5.  Works even if you're apart (via 4G + Nostr DM fallback)
    6.  Records rides (HD cam + SD card)
    7.  Is fully waterproof, 3D printed and wearable
    8.  Is offline-ready for mesh riding or global for remote rides

### Core System Architecture
The system consists of two main parts: a **Strider Hardware Device** worn by the rider, and a **Companion Mobile App** on the rider's phone.

1.  **Device-to-Device (Local Mesh):** The core functionality. Strider hardware units communicate directly with each other over a self-healing Wi-Fi mesh network for real-time voice chat. This is completely offline.
2.  **Device-to-App (Bluetooth):** The Strider device pairs with the mobile app via Bluetooth. It sends button commands (Play/Pause, PTT, Emergency) to the app and can receive credentials or notifications from it.
3.  **App-to-Nostr (Global Network):** The mobile app connects to the global Nostr network. It handles ride pairing, emergency alerts, and fallback text/voice messaging when riders are out of mesh range.

### Hardware Components (Final)
*   **MCU:** ESP32-WROOM
*   **Audio:** 2x MEMS Microphones (for noise cancellation), Helmet Speakers/Earbuds.
*   **Storage:** MicroSD Card Module.
*   **Camera:** HD Camera Module.
*   **Power:** Li-ion Battery, Charging Circuit, and USB-C for power and data.
*   **Controls:** 4x Waterproof Buttons (Play/Pause, Next, PTT, Emergency).
*   **Sensors:** Motion/Impact Sensor.
*   **Enclosure:** Custom 3D-Printed Waterproof Case.

### Firmware & Tech Stack (Device)
*   **Framework:** ESP-IDF (C++)
*   **Mesh:** ESP-MESH library
*   **Audio:** ESP-ADF (Audio Development Framework) with Opus codec.
*   **Peripherals:** Direct driver control for Camera (e.g., ESP32-CAM driver), SD Card (SPI), and Buttons (GPIO).

### Software & Tech Stack (Mobile App)
*   **Framework:** React Native (or Expo) with TypeScript.
*   **Connectivity:** Bluetooth LE for device communication.
*   **Nostr:** `nostr-tools` for all Nostr-related functionality.

### Next Steps (Prototype Zero)
The immediate goal is to build **Prototype Zero** to prove the core voice communication link.
1.  **Procure Hardware:** Get 2 sets of ESP32-WROOM dev boards, I²S mics & codecs, speakers, and buttons.
2.  **Assemble Prototype:** Connect components on a breadboard.
3.  **Flash Firmware:**
    *   Establish a basic ESP-MESH network.
    *   Write firmware to capture audio on one device when a PTT button is pressed.
    *   Transmit the raw audio data over the mesh.
    *   Receive and play the audio on the second device.
4.  **Success Condition:** Achieve a clear, low-latency voice link between the two breadboarded devices.

### Theme
*   **"Own Your Ride, Own Your Comms":** The vibe is empowerment, proving that with modern tools (LLMs, 3D printing, accessible PCBs), individuals can build superior hardware that they own and control completely.

### Core User Flow (Hardware MVP)
1.  **Power On:** The rider powers on their Strider device.
2.  **Auto-Mesh:** The device automatically scans for other Strider devices that share the same secret mesh credentials (SSID/password). It forms a self-healing, multi-hop mesh network with any nodes it finds.
3.  **Push-to-Talk:** The rider presses and holds a physical "Push-to-Talk" (PTT) button on the device.
4.  **Broadcast Voice:** While the PTT button is held, the microphone captures the rider's voice. The ESP32 digitizes, compresses, and broadcasts this audio data to all other nodes on the mesh network.
5.  **Receive & Play:** All other devices in the mesh receive the audio packets, decompress them, and play the audio through their connected helmet speakers in real-time.
6.  **(One-Time Setup):** A minimal PWA will be used to generate and share the mesh credentials with a group of riders via encrypted Nostr DMs. The Strider device will have a "setup mode" to receive these credentials from the PWA via Bluetooth LE.

### Key Hardware Components (MVP)
*   **Main MCU:** **ESP32-S3** (chosen for its dual-core performance, Wi-Fi/Bluetooth LE 5 support, and ample I/O).
*   **Audio Codec:** An **I²S Stereo Codec** (e.g., MAX9867, ES8388) to handle high-quality audio conversion.
*   **Microphone:** An **I²S MEMS Microphone** (e.g., INMP441) for clear digital audio input.
*   **Audio Output:** A simple amplifier driving helmet speakers or an earbud jack.
*   **Power System:** A single-cell LiPo battery with a **TP4056-based USB-C charging module**.
*   **Controls:** A single, tactile push-button for PTT.
*   **Enclosure:** A custom, 3D-printed case designed to be weather-resistant and mountable.

### Firmware & Tech Stack
*   **Core Framework:** **ESP-IDF** (Espressif IoT Development Framework). Chosen over Arduino for its high performance, direct hardware access, and robust support for ESP-MESH.
*   **Language:** **C++**
*   **Mesh Networking:** **ESP-MESH** library for building the self-healing network.
*   **Audio Processing:** **ESP-ADF** (Audio Development Framework) will be leveraged for its audio pipeline components (capture, encoding, decoding, playback).
*   **Voice Compression:** **Opus** codec, integrated via ESP-ADF, for the best balance of low latency and high audio quality at low bitrates.

### File Structure (Firmware Project)
```
strider-firmware/
├── main/
│   ├── main.cpp                 # Entry point, initialization
│   ├── audio_pipeline.cpp       # Configures and runs the ESP-ADF pipeline
│   ├── mesh_handler.cpp         # Manages all ESP-MESH logic
│   ├── input_handler.cpp        # Handles PTT button presses
│   └── ble_setup.cpp            # Handles receiving credentials in setup mode
├── components/                    # For any custom ESP-IDF components
├── CMakeLists.txt
├── partitions.csv
└── sdkconfig                    # Project configuration for ESP-IDF
```

### Build Decisions & Implementation Notes
*   **Hardware-First Is Key:** The core challenge is real-time audio over a wireless mesh. This LLD prioritizes solving that problem with dedicated hardware, which is the most reliable approach.
*   **Push-to-Talk for Simplicity:** Voice Activity Detection (VAD) is complex to tune correctly in a noisy environment. A physical PTT button is a robust and reliable starting point for the MVP.
*   **Nostr for Credentials, Not Voice:** The role of Nostr and the PWA is strictly for the secure, one-time setup of the offline mesh. This keeps the core device simple and avoids any internet dependency during a ride.

### Future Features (Post-MVP Roadmap)
*   **V2 - Vlogger Edition:** Integrate a **20MP camera module** and Micro SD card slot for high-resolution video recording.
*   **V3 - Full-Featured:** Add full Bluetooth host capabilities for music streaming from a phone and answering calls, plus implement a reliable VAD for true hands-free operation.

### Next Steps (Actionable)
1.  **Procure Core Components:** Order several ESP32-S3 development boards, I²S audio codec breakout boards, I²S microphones, and LiPo charging modules.
2.  **Breadboard the Prototype:** Assemble the MCU, audio codec, mic, speaker, and PTT button on a breadboard to prove the electronics work together.
3.  **Establish Dev Environment:** Set up the ESP-IDF toolchain on your development machine.
4.  **Test Basic Mesh:** Get two ESP32s to form an ESP-MESH network and successfully pass simple text data between them.
5.  **Test Audio Pipeline:** On a *single* device, use ESP-ADF to create a pipeline that captures audio from the I²S mic, encodes/decodes it with Opus, and plays it out the speaker (a loopback test).
6.  **Combine Mesh & Audio:** This is the core task. Stream the captured Opus audio packets from one device to the other over the mesh.
7.  **Design and Print v1 Case:** Once the electronics are proven, design a basic, functional enclosure in CAD software and 3D print it.
8.  **Develop Setup PWA:** Begin work on the simple PWA for sharing mesh credentials. 