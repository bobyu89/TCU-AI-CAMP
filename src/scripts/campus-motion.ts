// Only play one-shot effects in response to an action. Restoring a saved
// checkbox or loading another tab's progress should never replay the reward.
const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

function pulse(element: Element | null) {
  if (element && motion.matches) element.setAttribute("data-pulse", "");
}

function clearPulse(event: AnimationEvent) {
  if (!event.pseudoElement && event.target instanceof Element && event.target.hasAttribute("data-pulse")) {
    event.target.removeAttribute("data-pulse");
  }
}
document.addEventListener("animationend", clearPulse);
document.addEventListener("animationcancel", clearPulse);

document.addEventListener("change", event => {
  const box = event.target;
  if (!(box instanceof HTMLInputElement) || !motion.matches) return;
  if (box.matches("[data-checkoff]")) {
    const marker = box.closest("[data-mission]")?.querySelector(".step-no");
    if (box.checked) pulse(marker ?? null);
    else marker?.removeAttribute("data-pulse");
    pulse(document.querySelector(".guide-index [data-tcu-percent]"));
  } else if (box.checked && box.matches("[data-prep], [data-review], [data-step]")) {
    pulse(box);
  }
});

document.addEventListener("click", event => {
  if (event.target instanceof Element) pulse(event.target.closest(".formats a[download], [data-finish]"));
});
