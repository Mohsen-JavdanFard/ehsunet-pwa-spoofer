// 1. Spoofing iOS User-Agent & Touch Support
Object.defineProperty(navigator, 'userAgent', {
    get: () => "Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1"
});
Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5 });
Object.defineProperty(navigator, 'standalone', { get: () => true }); // Bypass "Add to Home Screen"
window.ontouchstart = null; 

// 🔥 THE FIX: Faking Apple's specific hardware orientation sensor
Object.defineProperty(window, 'orientation', { get: () => 0 }); // 0 equals Portrait in iOS

// 🔥 THE FIX: Faking internal window dimensions so JS logic thinks it's a phone screen
Object.defineProperty(window, 'innerWidth', { get: () => 393 });
Object.defineProperty(window, 'innerHeight', { get: () => 852 });
Object.defineProperty(window, 'outerWidth', { get: () => 393 });
Object.defineProperty(window, 'outerHeight', { get: () => 852 });

// 2. Spoofing Screen API
const mockScreen = {
    width: 393,
    height: 852,
    availWidth: 393,
    availHeight: 852,
    orientation: {
        type: 'portrait-primary',
        angle: 0,
        onchange: null,
        lock: () => Promise.resolve(),
        unlock: () => {}
    }
};
Object.defineProperty(window, 'screen', { get: () => mockScreen });

// 3. Bulletproof matchMedia interception
const originalMatchMedia = window.matchMedia;
window.matchMedia = function(query) {
    const q = query.toLowerCase(); // Case-insensitive check
    if (q.includes('orientation: portrait')) return { matches: true, media: query, onchange: null };
    if (q.includes('orientation: landscape')) return { matches: false, media: query, onchange: null };
    if (q.includes('display-mode: standalone')) return { matches: true, media: query, onchange: null };
    if (q.includes('display-mode: browser')) return { matches: false, media: query, onchange: null };
    return originalMatchMedia.call(window, query);
};

console.log("[Ehsunet Spoofer] iOS Standalone, Apple Gyroscope (Orientation=0), and Viewport successfully injected!");