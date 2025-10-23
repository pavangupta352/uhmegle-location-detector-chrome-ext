# Uhmegle Location Monitor - Chrome Extension

Super simple Chrome extension to display uhmegle chat locations on your bigger monitor.

## One-Time Installation (Takes 2 minutes!)

### Step 1: Generate Icons

1. Open `create-icons.html` in Chrome
2. Click each download button to save the 3 icon files
3. Make sure they're saved in this folder: `chrome-extension/`

### Step 2: Install Extension

1. Open Chrome and go to: `chrome://extensions/`
2. Turn ON "Developer mode" (top right toggle)
3. Click "Load unpacked"
4. Select the `chrome-extension` folder
5. Done! You'll see the extension icon in your toolbar

## How to Use (Super Easy!)

### First Time:

1. **Click the extension icon** (📍 in your toolbar)
2. **Click "Open Display on Big Screen"**
3. **Drag that window to your bigger monitor**
4. **Maximize it** or make it fullscreen (F11)

### Every Time After That:

1. Just open uhmegle in ANY Chrome tab
2. The location automatically updates on your big screen!
3. That's it! No buttons to click, no scripts to run!

## Features

✓ Works with ANY number of Chrome tabs or windows
✓ No need to close or restart Chrome
✓ Automatically detects location changes
✓ Beautiful full-screen display with animations
✓ Always running in the background
✓ One-time install, works forever!

## What You'll See

**On your bigger monitor:**
- Giant location text (e.g., "India", "United States")
- Smooth animations when location changes
- Timestamp of last update
- Connection status indicator

**In the extension popup:**
- Current location
- Status (Active/Waiting)
- Button to open display page

## Troubleshooting

### Location not showing?
- Make sure you're on the actual uhmegle site (not just uhmegle.com homepage)
- Make sure you've started a chat with someone
- Check the extension popup to see current status

### Display page not updating?
- Make sure the extension is installed and enabled at `chrome://extensions/`
- Try refreshing the display page
- Check that uhmegle is open in another tab

### Icons missing error?
- Open `create-icons.html` and download all 3 icons
- Make sure they're named exactly: `icon16.png`, `icon48.png`, `icon128.png`
- They should be in the same folder as `manifest.json`

## Customization

Want to change colors or fonts?
- Edit `display.html` - it's just HTML/CSS!
- Change the gradient colors, font sizes, etc.
- Reload the extension to see changes

## Technical Details

The extension consists of:
- **Content Script** - Runs on uhmegle pages, monitors for location text
- **Background Script** - Handles communication between tabs
- **Display Page** - Shows location in big text
- **Popup** - Control panel when you click the icon

It works by:
1. Monitoring the uhmegle page text for location patterns
2. Sending location updates to the background script
3. Background script broadcasts to all display pages
4. Display page shows it in big, beautiful text!

## Privacy

This extension:
- ✓ Only runs on pages you visit
- ✓ Doesn't collect or send any data anywhere
- ✓ Doesn't track you
- ✓ All processing happens locally in your browser
- ✓ Open source - you can read all the code!

## Comparison to Old Script

**Old Node.js Script:**
- ❌ Had to close all Chrome windows
- ❌ Had to restart Chrome with special flags
- ❌ Couldn't use your Chrome profile
- ❌ Complex setup every time

**New Chrome Extension:**
- ✅ Install once, works forever
- ✅ Use your normal Chrome with all settings
- ✅ Works with any number of tabs
- ✅ Click and done!

---

Enjoy your uhmegle chats with easy location viewing! 🌍
