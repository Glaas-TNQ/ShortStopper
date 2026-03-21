let overlayVisible = false;

function checkUrl() {
  const url = window.location.href.toLowerCase();
  const isShort = url.includes("youtube") && url.includes("shorts");

  if (isShort && !overlayVisible) {
    showOverlay();
  } else if (!isShort && overlayVisible) {
    removeOverlay();
  }
}

function showOverlay() {
  overlayVisible = true;

  const audio = new Audio(chrome.runtime.getURL("fahhh_KcgAXfs.mp3"));
  audio.volume = 1.0;
  audio.play();

  const defaultMessage = "Hey! You're watching YouTube Shorts. Is this really how you want to spend your time?";

  function createOverlay(message) {
    const overlay = document.createElement("div");
    overlay.id = "shortstopper-overlay";
    overlay.innerHTML = `
      <div id="shortstopper-box">
        <h2>ShortStopper</h2>
        <p id="shortstopper-msg"></p>
        <div id="shortstopper-buttons">
          <button id="shortstopper-back">Take me back</button>
          <button id="shortstopper-continue">Continue anyway</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    document.getElementById("shortstopper-msg").textContent = message;

    document.getElementById("shortstopper-back").addEventListener("click", () => {
      history.back();
    });

    document.getElementById("shortstopper-continue").addEventListener("click", () => {
      removeOverlay();
    });
  }

  if (chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get({ message: defaultMessage }, (data) => {
      createOverlay(data.message);
    });
  } else {
    createOverlay(defaultMessage);
  }
}

function removeOverlay() {
  overlayVisible = false;
  const overlay = document.getElementById("shortstopper-overlay");
  if (overlay) overlay.remove();
}

// Check on load
checkUrl();

// YouTube is a SPA — watch for URL changes
let lastUrl = location.href;
const observer = new MutationObserver(() => {
  if (location.href !== lastUrl) {
    lastUrl = location.href;
    checkUrl();
  }
});
observer.observe(document.body, { childList: true, subtree: true });
