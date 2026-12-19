// ==UserScript==
// @name         Krunkceptiv [DEV]
// @version      1.0.0
// @description  A krunker cheat
// @author       used to be z3db0y
// @match        *://*.krunker.io/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=krunker.io
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
    let xhr = new XMLHttpRequest();
    xhr.open('GET', 'http://localhost:31337', false);
    xhr.send();
    new Function(xhr.responseText)();
})();