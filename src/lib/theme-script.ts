// Shared with the server layout, so it holds no React and no "use client".
export const THEME_KEY = "theme";
export const DEFAULT_PREF = "dark" as "light" | "dark" | "system";
export const MEDIA = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before first paint so a light-mode visitor never sees a dark
 * flash. A string because it must execute before React hydrates.
 */
export const themeInitScript = `(function(){try{var p=localStorage.getItem("${THEME_KEY}");if(p!=="light"&&p!=="dark"&&p!=="system")p="${DEFAULT_PREF}";var d=p==="dark"||(p==="system"&&matchMedia("${MEDIA}").matches);var c=document.documentElement.classList;c.toggle("dark",d);c.toggle("light",!d);document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
