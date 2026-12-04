"use client";

import { useSyncExternalStore } from "react";

const detailHashEvent = "portfolio:detail-hash";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  window.addEventListener(detailHashEvent, onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(detailHashEvent, onChange);
  };
}

function getHash() {
  return window.location.hash;
}

function getServerHash() {
  return "";
}

export function useDetailHash() {
  return useSyncExternalStore(subscribe, getHash, getServerHash);
}

export function updateDetailHash(hash: string, replace = false) {
  if (window.location.hash !== hash) {
    if (replace) {
      window.history.replaceState(window.history.state, "", hash);
    } else {
      window.history.pushState(window.history.state, "", hash);
    }
  }
  // pushState and replaceState do not dispatch the browser's hashchange event.
  window.dispatchEvent(new Event(detailHashEvent));
}
