# 🎭 Ehsunet Mobile Spoofer

An advanced, Manifest V3 Chrome Extension engineered to bypass strict mobile-only restrictions and orientation locks on Progressive Web Apps (PWAs). 

## 🚀 The Engineering Challenge
Modern PWAs and banking applications no longer rely solely on `User-Agent` strings. They actively query deep hardware APIs (like `window.screen.orientation` and `navigator.maxTouchPoints`) and utilize CSS Media Queries (`matchMedia`) to lock out desktop users. 

## 🛠️ The Solution
Instead of traditional request-header modification, this extension performs a sophisticated **DOM-level Man-in-the-Middle injection**. 

By utilizing Manifest V3's `chrome.scripting` API and executing directly within the `MAIN` world, the extension systematically overrides core browser APIs before the target application's JavaScript environment is initialized.

**Key Achievements:**
*   Bypassed strict PWA hardware orientation locks (achieving 100% environment emulation) by engineering a dynamic AST/DOM interceptor that spoofs `matchMedia` and Touch APIs.
*   Optimized extension performance and reduced unnecessary code execution by implementing a domain-specific activation toggle using asynchronous `chrome.storage`.

## ⚙️ Core Architecture & Overrides
*   **Touch Emulation:** Forces `navigator.maxTouchPoints` to emulate capacitive screens.
*   **Orientation Spoofing:** Overrides `window.screen` objects to simulate a fixed portrait viewport (`412x915`).
*   **CSS Bypass:** Intercepts `window.matchMedia` natively to force positive responses for `orientation: portrait` queries, seamlessly bypassing UI rotation locks.

## 📦 Installation (Developer Mode)
1. Clone this repository: `git clone https://github.com/Mohsen-JavdanFard/ehsunet-mobile-spoofer.git`
2. Open Chrome/Edge and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the cloned directory.
5. Click the extension icon on any restricted PWA to toggle the spoofing engine.

---
*Engineered by Mohsen Javdan Fard for the Ehsunet Infrastructure Ecosystem.*