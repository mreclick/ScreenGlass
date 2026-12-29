/* ScreenGlass update notification — a small error-style toast in the
   bottom-left corner of the primary monitor. */
(function () {
  const { invoke, listen } = window.SG;

  const latest = document.getElementById("latest");
  const current = document.getElementById("current");
  const close = document.getElementById("close");
  const toast = document.getElementById("toast");

  let url = "https://github.com/mreclick/ScreenGlass/releases/latest";
  let hideTimer = 0;

  function show(info) {
    if (!info) return;
    latest.textContent = "v" + (info.latest || "");
    current.textContent = "v" + (info.current || "");
    if (info.url) url = info.url;

    toast.classList.remove("leaving");
    toast.classList.add("shown");
    clearTimeout(hideTimer);
    // Auto-hide after 9 seconds, like a Windows toast; clicking opens the release.
    hideTimer = setTimeout(dismiss, 9000);
  }

  function dismiss() {
    clearTimeout(hideTimer);
    toast.classList.remove("shown");
    toast.classList.add("leaving");
    setTimeout(() => invoke("close_update_notice"), 180);
  }

  close.addEventListener("click", (event) => {
    event.stopPropagation();
    dismiss();
  });

  toast.addEventListener("click", () => {
    invoke("open_url", { url });
    dismiss();
  });

  if (location.protocol !== "http:" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    toast.classList.add("animate");
  }

  // The backend emits the payload after the window exists; in a browser preview
  // show sample values so the toast can still be reviewed.
  listen("update-notice", (info) => show(info));
  if (window.SG && !window.SG.isTauri) {
    show({ latest: "0.1.12", current: "0.1.10", url });
  }
})();
