const locationEl = document.getElementById('location');
const statusEl = document.getElementById('status');
const timestampEl = document.getElementById('timestamp');
const indicatorEl = document.getElementById('indicator');
const displayEl = document.getElementById('locationDisplay');
const instructionsEl = document.getElementById('instructions');

let isConnected = false;

// Get initial location from storage
chrome.storage.local.get(['currentLocation'], (result) => {
    if (result.currentLocation) {
        updateLocation(result.currentLocation);
        setConnected(true);
    }
});

// Request current location from background script
chrome.runtime.sendMessage({ type: 'GET_LOCATION' }, (response) => {
    if (response && response.location) {
        updateLocation(response.location);
        setConnected(true);
    }
});

// Listen for location updates
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'LOCATION_CHANGED') {
        updateLocation(message.location);
        setConnected(true);
    }
});

function setConnected(connected) {
    isConnected = connected;
    if (connected) {
        statusEl.textContent = 'Connected - Monitoring location changes';
        statusEl.className = 'status connected';
        indicatorEl.className = 'indicator connected';
        instructionsEl.style.display = 'none';
    } else {
        statusEl.textContent = 'Waiting for uhmegle connection...';
        statusEl.className = 'status waiting';
        indicatorEl.className = 'indicator';
        instructionsEl.style.display = 'block';
    }
}

function updateLocation(location) {
    const oldLocation = locationEl.textContent;

    if (location !== oldLocation && location !== 'Waiting for connection...') {
        // Add pulse animation
        displayEl.classList.remove('pulse');
        void displayEl.offsetWidth; // Trigger reflow
        displayEl.classList.add('pulse');

        // Update location
        locationEl.textContent = location;

        // Update timestamp
        const now = new Date();
        timestampEl.textContent = `Updated: ${now.toLocaleTimeString()}`;

        console.log('Location updated:', location);
    } else {
        locationEl.textContent = location;
    }
}

// Check connection periodically
setInterval(() => {
    chrome.runtime.sendMessage({ type: 'GET_LOCATION' }, (response) => {
        if (chrome.runtime.lastError) {
            console.error('Connection error:', chrome.runtime.lastError);
            setConnected(false);
        }
    });
}, 5000);

console.log('Uhmegle Location Display - Ready');
