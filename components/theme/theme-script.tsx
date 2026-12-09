/**
 * Runs synchronously in <head> before first paint, so the correct theme is
 * applied with no flash. Preference: "light" | "dark" | "system" (default).
 */
const script = `(function(){try{var d=document.documentElement,p=localStorage.getItem("theme");if(p!=="light"&&p!=="dark")p="system";var t=p==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;d.setAttribute("data-theme",t);d.setAttribute("data-theme-pref",p)}catch(e){}})()`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
