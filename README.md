# ShortStopper

A Chrome extension that helps you break the YouTube Shorts habit by showing a warning overlay every time you navigate to Shorts, encouraging more mindful browsing.

## Features

- **Shorts Detection** — Automatically detects when you navigate to YouTube Shorts (works with YouTube's SPA navigation)
- **Warning Overlay** — Displays a full-screen popup asking if Shorts is really how you want to spend your time
- **Customizable Message** — Change the warning text from the extension's options page
- **Cross-device Sync** — Settings are synced across devices via Chrome Sync Storage

## Installation

1. Clone or download this repository
2. Open `chrome://extensions/` in your browser
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the `ShortStopper` folder

## Usage

Once installed, the extension runs automatically on YouTube. When you land on a Shorts page, an overlay appears with two options:

- **Take me back** — Returns to the previous page
- **Continue anyway** — Dismisses the overlay

To customize the warning message, right-click the extension icon → **Options**.

## Tech Stack

- Manifest V3
- Vanilla JavaScript
- Chrome Storage Sync API
- MutationObserver for SPA URL detection
