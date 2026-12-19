export const THEME_STORAGE_KEY = "andre-portfolio-theme";

/**
 * Runs synchronously before the page paints to apply the stored (or system)
 * theme to <html>, preventing a flash of the wrong theme.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}")||"system";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
