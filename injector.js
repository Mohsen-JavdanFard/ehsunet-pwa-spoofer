// 1. Spoofing User-Agent & Touch Support
Object.defineProperty(navigator, 'userAgent', {
    get: () => "Mozilla/5.0 (Linux; Android 13; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Mobile Safari/537.36"
});
Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5 });
window.ontouchstart = null; // Fake touch event support

// 2. Spoofing Screen Object & Orientation API
const mockScreen = {
    width: 412,
    height: 915,
    availWidth: 412,
    availHeight: 915,
    orientation: {
        type: 'portrait-primary',
        angle: 0,
        onchange: null,
        lock: () => Promise.resolve(),
        unlock: () => {}
    }
};
Object.defineProperty(window, 'screen', { get: () => mockScreen });

// 3. Mocking matchMedia (Crucial for bypassing "Rotate your phone" CSS locks)
const originalMatchMedia = window.matchMedia;
window.matchMedia = function(query) {
    // If the site asks "Are you in portrait mode?", always say YES!
    if (query.includes('orientation: portrait')) {
        return { matches: true, media: query, onchange: null, addListener: () => {}, removeListener: () => {} };
    }
    // If the site asks "Are you in landscape mode?", always say NO!
    if (query.includes('orientation: landscape')) {
        return { matches: false, media: query, onchange: null, addListener: () => {}, removeListener: () => {} };
    }
    return originalMatchMedia.call(window, query);
};

console.log("[Ehsunet Spoofer] Mobile environment and Portrait orientation successfully injected!");