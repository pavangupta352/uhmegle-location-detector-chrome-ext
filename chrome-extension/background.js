// Store the current location
let currentLocation = 'Waiting for connection...';

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'LOCATION_UPDATE') {
    console.log('Location update received:', message.location);
    currentLocation = message.location;

    // Broadcast to all display pages
    chrome.runtime.sendMessage({
      type: 'LOCATION_CHANGED',
      location: currentLocation
    }).catch(() => {
      // Ignore errors if no display page is open
    });

    // Save to storage so display page can get it on load
    chrome.storage.local.set({ currentLocation: currentLocation });

    sendResponse({ success: true });
  } else if (message.type === 'GET_LOCATION') {
    sendResponse({ location: currentLocation });
  }

  return true; // Keep channel open for async response
});

console.log('Uhmegle Location Monitor - Background script loaded');
