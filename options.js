const defaultMessage = "Hey! You're watching YouTube Shorts. Is this really how you want to spend your time?";

document.addEventListener("DOMContentLoaded", () => {
  const textarea = document.getElementById("message");
  const saveBtn = document.getElementById("save");
  const status = document.getElementById("status");

  chrome.storage.sync.get({ message: defaultMessage }, (data) => {
    textarea.value = data.message;
  });

  saveBtn.addEventListener("click", () => {
    chrome.storage.sync.set({ message: textarea.value }, () => {
      status.classList.add("show");
      setTimeout(() => status.classList.remove("show"), 2000);
    });
  });
});
