# Strider: Prototype Zero Checklist

This document outlines all the necessary hardware, tools, and software required to build and test the first two "Prototype Zero" units. The goal is to prove the core voice-over-mesh functionality.

---

## ✅ Hardware Components

You will need **TWO (2) sets** of the following items, one for each prototype unit.

*   **[ ] Main Controller (MCU):**
    *   **Item:** ESP32-WROOM Development Board
    *   **Notes:** Look for a board with a `-D` or `-U` variant (e.g., `ESP32-DevKitC-32D`). The key is that it must have a USB port (either Micro-USB or USB-C) directly on the board for easy programming.

*   **[ ] Audio Input (Microphone):**
    *   **Item:** I²S MEMS Microphone Breakout Board
    *   **Notes:** A popular and well-supported choice is the `INMP441`. Make sure it's on a "breakout board" with pins you can easily plug into a breadboard.

*   **[ ] Audio Output (Codec & Amplifier):**
    *   **Item:** I²S Stereo Codec + Amplifier Breakout Board
    *   **Notes:** A great option is a board based on the `MAX98357A`. This combines the digital-to-analog converter (codec) and the amplifier into one simple board that can directly drive a small speaker.

*   **[ ] Speaker:**
    *   **Item:** Small 3W or 5W Speaker
    *   **Notes:** Any small speaker will do for testing. You can also use a standard pair of wired earbuds by cutting the plug off and wiring them directly to the amplifier board.

*   **[ ] Control:**
    *   **Item:** Tactile Push-Button
    *   **Notes:** A standard "6mm" or "12mm" breadboard-friendly tactile button.

*   **[ ] Prototyping Essentials:**
    *   **Item:** Solderless Breadboard (400 or 800-point)
    *   **Item:** Jumper Wires (a pack of male-to-male wires)
    *   **Item:** USB Cable (to match your ESP32 board's port)

---

## 🧰 Tools & Supplies

These are the general tools you'll need for this and future phases.

*   **[ ] 3D Printer:**
    *   **Notes:** Not needed for Prototype Zero, but essential for printing the case later.

*   **[ ] Soldering Iron & Solder:**
    *   **Notes:** We will try to build Prototype Zero entirely on the breadboard without soldering. However, you may need to solder header pins onto the component breakout boards if they don't come pre-soldered.

*   **[ ] Computer:**
    *   **Notes:** Your main machine for programming the devices.

---

## 🖥️ Software Setup

This is the initial software environment we will set up together once you have the hardware.

*   **[ ] Code Editor:**
    *   **Item:** Visual Studio Code (VS Code)
    *   **URL:** [https://code.visualstudio.com/](https://code.visualstudio.com/)

*   **[ ] ESP32 Toolchain:**
    *   **Item:** Espressif IDF Plugin for VS Code
    *   **Notes:** I will guide you through installing this from within VS Code. It contains everything needed to compile C++ code and "flash" it to the ESP32 boards. 