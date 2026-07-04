# 🎭 Ehsunet PWA Spoofer

An advanced, Manifest V3 Chrome Extension engineered to bypass strict mobile-only restrictions, iOS Standalone installation locks, and orientation walls on modern Progressive Web Apps (PWAs). 

## 🚀 The Engineering Challenge
Modern PWAs (especially highly restricted financial web apps) no longer rely solely on `User-Agent` strings. They deploy multiple layers of defense:
1. Deep hardware API queries (`window.screen.orientation`, Apple's gyroscope sensors).
2. UI rotation locks via CSS Media Queries (`matchMedia`).
3. Forcing iOS Standalone mode overlays to ensure the app is installed on the Home Screen.

## 🛠️ The Solution
Instead of traditional request-header modification, this extension performs a sophisticated **DOM-level Man-in-the-Middle injection**. 

By utilizing Manifest V3's `chrome.scripting` API and executing directly within the `MAIN` world, the extension systematically overrides core browser APIs before the target application's JavaScript environment is initialized.

**Key Achievements:**
*   **Bypassed strict PWA installation locks:** Faked iOS `navigator.standalone` mode to suppress "Add to Home Screen" overlays.
*   **Hardware Spoofing:** Achieved 100% environment emulation by overriding Apple-specific `window.orientation` sensors and `navigator.maxTouchPoints`.
*   **CSS Bypass:** Intercepted `window.matchMedia` natively to force positive responses for `orientation: portrait` queries.

## ⚙️ Core Architecture & Overrides
*   **Touch Emulation:** Forces capacitive screen emulation.
*   **Orientation Spoofing:** Overrides `window.screen` objects and internal Apple sensors to simulate a fixed portrait viewport (`412x915`).
*   **iOS Standalone Emulation:** Injects `navigator.standalone = true` to bypass PWA install gates.

## 📦 Installation & Usage (Developer Mode)
1. Clone this repository: `git clone https://github.com/Mohsen-JavdanFard/ehsunet-pwa-spoofer.git`
2. Open Chrome/Edge and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right corner.
4. Click **Load unpacked** and select the cloned directory.
5. Click the extension icon on any restricted PWA to toggle the spoofing engine.

### 🚨 CRITICAL USAGE STEP: Viewport Alignment
While this extension perfectly blinds the JavaScript execution environment, raw CSS rendering engines still read the physical dimensions of your desktop browser window. 
**To prevent UI distortion and ensure 100% functionality on ultra-strict PWAs:**
*   Exit full-screen mode.
*   Physically resize your desktop browser window from the edges to form a vertical rectangle (mimicking a smartphone's aspect ratio).
*   Refresh the page (`Ctrl + F5`).

---
*Engineered by Mohsen Javdan Fard for the Ehsunet Infrastructure Ecosystem.*