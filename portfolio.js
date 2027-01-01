"use strict";
document.documentElement.classList.add("js");
const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const themeColor = document.querySelector('meta[name="theme-color"]');
function applyTheme(theme, persist = true) {
  const dark = theme === "dark";
  root.dataset.theme = dark ? "dark" : "light";
  themeColor.content = dark ? "#201e1d" : "#f7f3ed";
  themeButton.querySelector("span").textContent = dark ? "☀" : "☾";
  themeButton.querySelector(".theme-text").textContent = dark ? "Light" : "Dark";
  themeButton.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " theme");
  if (persist) { try { localStorage.setItem("soumya-portfolio-theme", root.dataset.theme); } catch {} }
}
let initialTheme = "light";
try { if (localStorage.getItem("soumya-portfolio-theme") === "dark") initialTheme = "dark"; } catch {}
applyTheme(initialTheme, false);
themeButton.hidden = false;
themeButton.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));
function setMenu(open, returnFocus = false) {
  navLinks.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuButton.textContent = open ? "×" : "☰";
  if (returnFocus) menuButton.focus();
}
menuButton.hidden = false;
menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
navLinks.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") setMenu(false, true); });
window.matchMedia("(max-width: 760px)").addEventListener("change", () => setMenu(false));
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
