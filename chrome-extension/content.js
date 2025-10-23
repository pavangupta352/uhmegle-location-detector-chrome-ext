// Only run on uhmegle or omegle sites
if (window.location.href.includes('uhmegle') || window.location.href.includes('omegle')) {
  console.log('Uhmegle Location Monitor - Content script active');

  let lastLocation = '';

  // Function to extract location from page
  function extractLocation() {
    // Look for text matching "You're now chatting with a random stranger"
    const bodyText = document.body.innerText;

    // Try to find the location pattern
    const patterns = [
      /You're now chatting with a random stranger\.?\s*([^\n.]+)/i,
      /random stranger\.?\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/,
      /stranger from\s+([^\n.]+)/i,
      /Stranger:\s*([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/
    ];

    for (const pattern of patterns) {
      const match = bodyText.match(pattern);
      if (match && match[1]) {
        let location = match[1].trim();
        // Clean up the location
        location = location.replace(/\.$/, ''); // Remove trailing period
        location = location.split('\n')[0]; // Take only first line
        location = location.substring(0, 50); // Max 50 chars

        // Make sure it looks like a location (not too long, has letters)
        if (location.length > 2 && location.length < 50 && /[a-zA-Z]/.test(location)) {
          return location;
        }
      }
    }

    // Alternative: Look for specific elements that might contain location
    const elements = document.querySelectorAll('div, span, p');
    for (const element of elements) {
      const text = element.textContent;
      if (text && text.includes('random stranger')) {
        // Try to extract location from nearby text
        const siblings = [element.nextSibling, element.nextElementSibling];
        for (const sibling of siblings) {
          if (sibling && sibling.textContent) {
            const siblingText = sibling.textContent.trim();
            if (siblingText.length > 2 && siblingText.length < 50 && /^[A-Z]/.test(siblingText)) {
              return siblingText;
            }
          }
        }
      }
    }

    return null;
  }

  // Function to send location update
  function sendLocationUpdate(location) {
    if (location && location !== lastLocation) {
      lastLocation = location;
      console.log('Sending location update:', location);

      chrome.runtime.sendMessage({
        type: 'LOCATION_UPDATE',
        location: location
      }).catch(error => {
        console.error('Error sending location:', error);
      });
    }
  }

  // Check for location every 500ms
  setInterval(() => {
    const location = extractLocation();
    if (location) {
      sendLocationUpdate(location);
    }
  }, 500);

  // Also monitor DOM changes
  const observer = new MutationObserver(() => {
    const location = extractLocation();
    if (location) {
      sendLocationUpdate(location);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });

  console.log('Location monitoring started');
}
