// Create the context menu item once when the extension is installed/updated
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "fill-placeholder",
    title: "Fill with placeholder text",
    contexts: ["editable"], // only show on focusable/editable elements
  });
});

// When the menu item is clicked, message the content script in the active tab
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "fill-placeholder" && tab?.id) {
    chrome.tabs.sendMessage(tab.id, { action: "fill-placeholder" });
  }
});
