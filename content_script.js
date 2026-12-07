// From EME Logger extension

urls = [
    'netflix_max_bitrate.js',
    'netflix_auto_skip.js'
];

// promisify chrome storage API for easier chaining
function chromeStorageGet(opts) {
    return new Promise((resolve, reject) => {
        chrome.storage.sync.get(opts, (items) => {
            if (chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError));
            } else {
                resolve(items);
            }
        });
    });
}

function addSettingsToHtml(settings) {
    const mainScript = document.createElement('script');
    mainScript.type = 'application/json';
    mainScript.text = JSON.stringify(settings);
    mainScript.id = "netflix-4k-5.1ddplus-settings";
    document.documentElement.appendChild(mainScript);

    console.log("Loaded settings");
}

async function loadScripts() {
    await Promise.all(urls.map(async (url) => {
        const mainScriptUrl = await chrome.runtime.getURL(url);
        const mainScript = document.createElement('script');
        mainScript.type = 'application/javascript';
        mainScript.src = mainScriptUrl;
        mainScript.async = false;
        document.documentElement.appendChild(mainScript);
    }));
}

chromeStorageGet({
    setMaxBitrate: false,
    AutoSkip: false,
    fkhouse: false,
    useallSub: false,
    useddplus: false,
    enableDolbyVision: false,
    useAVC: false,
    useFHD: false,
    useHA: false,
    useAVCH: false,
    usevp9: false,
    useav1: false,
    useprk: false,
    usedef: false,
    usef4k: false,
    usef12k: false,
    closeimsc: false,
    useimscn: false,
    usehevc: false,
    imdef: false,
    usesl: false,
    useb: false,
}).then(items => {
    addSettingsToHtml(items);
}).then(() => {
    return loadScripts();
}).catch(error => {
    console.error("Error:", error);
});
