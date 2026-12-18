import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// The desktop doc sidebar is position: fixed (see "Doc sidebar jitter fix" in
// src/css/custom.css) and the footer is drawn over it. At the end of a page
// the footer would cover the bottom of the sidebar, and its last items and the
// collapse button could not be scrolled into view. This keeps
// --hw-footer-overlap at the height of the footer part that is on screen; the
// sidebar is that much shorter, so its own scrolling reaches every item.

function update() {
  const footer = document.querySelector('.footer');
  const overlap = footer
    ? Math.max(0, Math.round(window.innerHeight - footer.getBoundingClientRect().top))
    : 0;
  document.documentElement.style.setProperty('--hw-footer-overlap', `${overlap}px`);
}

let frame = 0;
function queue() {
  if (!frame) {
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  }
}

if (ExecutionEnvironment.canUseDOM) {
  window.addEventListener('scroll', queue, {passive: true});
  window.addEventListener('resize', queue);
}

export function onRouteDidUpdate() {
  if (ExecutionEnvironment.canUseDOM) queue();
}
