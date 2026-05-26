// Track the last right-clicked input/textarea element
let lastRightClickedInput = null;

// Check whether an element is an eligible text input
function isEligibleInput(el) {
  return (
    (el.tagName === "INPUT" &&
      ["text", "email", "search", "tel", "url", "password", "number", ""].includes(
        (el.type || "").toLowerCase()
      )) ||
    el.tagName === "TEXTAREA" ||
    el.isContentEditable
  );
}

document.addEventListener(
  "contextmenu",
  (event) => {
    const el = event.target;
    lastRightClickedInput = isEligibleInput(el) ? el : null;
  },
  true
);

// Cmd+Click (Mac) or Ctrl+Click (Windows/Linux) on an input fills it immediately
document.addEventListener(
  "click",
  (event) => {
    if (!event.metaKey && !event.ctrlKey) return;

    const el = event.target;

    if (isEligibleInput(el)) {
      event.preventDefault();
      fillElement(el);
    }
  },
  true
);

// Fill an element with its placeholder text
function fillElement(el) {
  if (el.isContentEditable) {
    // For contenteditable elements, use the aria-placeholder or data-placeholder attribute
    const placeholder =
      el.getAttribute("aria-placeholder") ||
      el.getAttribute("data-placeholder") ||
      el.getAttribute("placeholder");
    if (placeholder) el.textContent = placeholder;
  } else {
    const placeholder = el.placeholder;
    if (placeholder) {
      // Set the value and dispatch input/change events so frameworks (React, Vue, etc.) detect the change
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        el.tagName === "TEXTAREA"
          ? window.HTMLTextAreaElement.prototype
          : window.HTMLInputElement.prototype,
        "value"
      )?.set;

      if (nativeInputValueSetter) {
        nativeInputValueSetter.call(el, placeholder);
      } else {
        el.value = placeholder;
      }

      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }
}

// Listen for the fill command from the background script
chrome.runtime.onMessage.addListener((message) => {
  if (message.action !== "fill-placeholder") return;

  const el = lastRightClickedInput;

  if (!el) return;

  fillElement(el);
});
