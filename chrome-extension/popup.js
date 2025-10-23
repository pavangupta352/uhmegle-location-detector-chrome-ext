const currentLocationEl = document.getElementById('currentLocation');
const statusTextEl = document.getElementById('statusText');
const statusIndicatorEl = document.getElementById('statusIndicator');
const openDisplayBtn = document.getElementById('openDisplay');

// Get current location
function updateCurrentLocation() {
    chrome.runtime.sendMessage({ type: 'GET_LOCATION' }, (response) => {
        if (response && response.location) {
            currentLocationEl.textContent = response.location;

            if (response.location !== 'Waiting for connection...') {
                statusTextEl.textContent = 'Active - Monitoring';
                statusIndicatorEl.classList.add('active');
            } else {
                statusTextEl.textContent = 'Waiting for uhmegle';
                statusIndicatorEl.classList.remove('active');
            }
        }
    });
}

// Update on load
updateCurrentLocation();

// Update every second
setInterval(updateCurrentLocation, 1000);

// Open display page
openDisplayBtn.addEventListener('click', () => {
    chrome.windows.create({
        url: chrome.runtime.getURL('display.html'),
        type: 'popup',
        width: 800,
        height: 600
    });
});

// Listen for location updates
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'LOCATION_CHANGED') {
        currentLocationEl.textContent = message.location;
        statusTextEl.textContent = 'Active - Monitoring';
        statusIndicatorEl.classList.add('active');
    }
});
