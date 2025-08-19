document.addEventListener('DOMContentLoaded', () => {
    const licenseLock = document.getElementById("license__lock");
    const allFeatures = document.getElementById("everything__container");
    allFeatures.style.display = "none";

    setTimeout(initPlugin, 2000);
});

// Grace Period Checker
function isWithinGrace(lastVerified) {
    const GRACE_DAYS = 12; // 12 Days grace period
    const last = new Date(lastVerified);
    const now = new Date();
    const diffInDays = (now - last) / (1000 * 60 * 60 * 24);
    return diffInDays <= GRACE_DAYS;
}

// Main Activation + Validation Flow
var licensePromptInput = document.getElementById("license__prompt");
var licensePromptButton = document.getElementById("license__prompt__button");
const loadingScreen = document.getElementById("loading");

licensePromptButton.addEventListener('click', async () => {




    // trim userInput, handle empty input box
    const userInput = licensePromptInput.value.trim();
    if (!userInput) return alert("Please enter a license key.");

    // show loading screen
    loadingScreen.style.display = "flex";

    // Step 1: Validate
    const res = await fetch('https://duckys-text-license-server.onrender.com/validate-license', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ license: userInput })
    });
    const data = await res.json();

    if (!data.valid) {
        loadingScreen.style.display = "none";
        return alert("Invalid license key.");
    }

    // Step 2: Activate (if needed)
    let deviceId = localStorage.getItem("ducky_device_id");
    if (!deviceId) {
        deviceId = crypto.randomUUID();
        localStorage.setItem("ducky_device_id", deviceId);
    }

    const hasActivated = localStorage.getItem("ducky_activated");
    if (!hasActivated) {
        const activationRes = await fetch('https://duckys-text-license-server.onrender.com/activate-license', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ license: userInput, device_id: deviceId })
        });
        const activationData = await activationRes.json();
        if (!activationData.activated) {
            loadingScreen.style.display = "none";
            return alert("Activation failed.\nLicense: " + userInput + "\nContact zak@xlns.media for support.");
        }

        localStorage.setItem("ducky_activated", "true");
    }


    // Step 3: Save license state
    localStorage.setItem("ducky_license_data", JSON.stringify({
        license: userInput,
        lastVerified: new Date().toISOString()
    }));

    loadingScreen.style.display = "none";
    initPlugin();
});

function showLicensePrompt() {
    loadingScreen.style.display = "none";
}

function initPlugin() {
    document.getElementById("license__lock").style.display = "none";
    document.getElementById("everything__container").style.display = "flex";
}
