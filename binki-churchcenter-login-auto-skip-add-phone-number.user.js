// ==UserScript==
// @name binki-churchcenter-login-auto-skip-add-phone-number
// @homepageURL https://github.com/binki/binki-churchcenter-login-auto-skip-add-phone-number
// @version 1.0.0
// @match https://*.churchcenter.com/*
// @require https://raw.githubusercontent.com/binki/binki-userscript-when-element-changed-async/88cf57674ab8fcaa0e86bdf5209342ec7780739a/binki-userscript-when-element-changed-async.js
// @require https://raw.githubusercontent.com/binki/binki-userscript-when-element-query-selector-async/0a9c204bdc304a9e82f1c31d090fdfdf7b554930/binki-userscript-when-element-query-selector-async.js
// ==/UserScript==//


(async () => {
  while (true) {
    // Wait for the URL to be right.
    if (window.location.pathname.startsWith('/login')) {
      // The input shown in the prompt to to add a phone number to your profile is indistinguishable from the
      // input shown to log in with your telephone number. We need to load a few elements.
      const deviceValueInput = await whenElementQuerySelectorAsync(document.body, '#device_value[name=tel]');
      // If we can’t find a skip button (a button without a type attribute with a containing span (which
      // holds the SVG arrow for the Skip button)), this isn’t our screen.
      const maybeSkipButtonSpan = deviceValueInput.closest('form').querySelector('button:not([type=submit]) > span');
      if (maybeSkipButtonSpan) {
        console.log('Found prompt to add a mobile number to account. Skipping…');
        maybeSkipButtonSpan.closest('button').click();
        // We are done, so try to avoid fiddling with anything the user is doing on the login screens until visiting again.
        while (window.location.pathname.startsWith('/login')) {
          await whenElementChangedAsync(document.body);
        }
      }
    }
    // Wait for something to change before checking again.
    await whenElementChangedAsync(document.body);
  }
})();
