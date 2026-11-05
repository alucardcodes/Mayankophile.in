const preloader = document.querySelector(".preloader");

if (preloader) {
  const minimumVisibleTime = 650;
  const startedAt = performance.now();
  let dismissed = false;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    const remainingTime = Math.max(0, minimumVisibleTime - (performance.now() - startedAt));
    window.setTimeout(() => {
      document.documentElement.classList.add("is-loaded");
    }, remainingTime);
  };

  if (document.readyState === "complete") {
    dismiss();
  } else {
    window.addEventListener("load", dismiss, { once: true });
    window.setTimeout(dismiss, 2500);
  }
}
