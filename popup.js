document.addEventListener('DOMContentLoaded', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const url = new URL(tab.url);
    const domain = url.hostname;
    
    document.getElementById('current-domain').textContent = domain;
    const toggleBtn = document.getElementById('toggle-btn');

    // چک کردن وضعیت فعلی دامنه
    chrome.storage.local.get(['activeDomains'], function(result) {
        let domains = result.activeDomains || [];
        if (domains.includes(domain)) {
            toggleBtn.textContent = "Disable on this site";
            toggleBtn.classList.add('remove');
        }
    });

    // تغییر وضعیت با کلیک
    toggleBtn.addEventListener('click', () => {
        chrome.storage.local.get(['activeDomains'], function(result) {
            let domains = result.activeDomains || [];
            if (domains.includes(domain)) {
                domains = domains.filter(d => d !== domain);
                toggleBtn.textContent = "Enable on this site";
                toggleBtn.classList.remove('remove');
            } else {
                domains.push(domain);
                toggleBtn.textContent = "Disable on this site";
                toggleBtn.classList.add('remove');
            }
            chrome.storage.local.set({ activeDomains: domains }, () => {
                chrome.tabs.reload(tab.id); // رفرش صفحه برای اعمال تغییرات
            });
        });
    });
});