chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.status === 'loading' && tab.url) {
        const url = new URL(tab.url);
        const domain = url.hostname;

        chrome.storage.local.get(['activeDomains'], async (result) => {
            const domains = result.activeDomains || [];
            if (domains.includes(domain)) {
                await chrome.scripting.executeScript({
                    target: { tabId: tabId },
                    files: ['injector.js'],
                    world: 'MAIN', // اجرای کد در هسته اصلی صفحه برای فریب دادن جاوااسکریپت سایت
                    injectImmediately: true
                });
            }
        });
    }
});