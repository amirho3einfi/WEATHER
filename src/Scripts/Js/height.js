function setDynamicHeight() {
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty("--vh", `${vh}px`);
}

window.addEventListener("resize", setDynamicHeight);
window.addEventListener("load", setDynamicHeight);
setDynamicHeight();
