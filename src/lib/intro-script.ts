// Shared with the server layout, so it holds no React and no "use client".
export const INTRO_SEEN_KEY = "intro-seen";
/** On <html>: the cover is up, so the page under it holds still. */
export const COVER_CLASS = "intro";
/** On <html>: the cover is open but the jet is still in the air. */
export const FLIGHT_CLASS = "intro-flight";

/**
 * Runs in <head> before first paint, so the page never flashes before its cover.
 * The cover shows on a first visit to "/" only; "/?intro" replays it. If the app
 * never hydrates, the timeout takes the cover away so nobody is locked out.
 */
export const introInitScript = `(function(){try{var d=document.documentElement;if(location.pathname!=="/"||location.hash)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var replay=/[?&]intro(=|&|$)/.test(location.search);if(!replay&&sessionStorage.getItem("${INTRO_SEEN_KEY}"))return;d.classList.add("${COVER_CLASS}");setTimeout(function(){if(!d.dataset.introReady)d.classList.remove("${COVER_CLASS}")},6000);}catch(e){}})();`;
