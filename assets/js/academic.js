// Respect the new section spacing instead of the legacy theme's fixed offset.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  document.querySelectorAll('.nav-group[open]').forEach(group => { group.open = false; });
  const addedTabIndex = !target.hasAttribute('tabindex');
  if (addedTabIndex) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (addedTabIndex) target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  history.pushState(null, '', url.hash);
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
}, true);

// Close the editorial course dropdown when clicking elsewhere.
document.addEventListener('click', event => {
  document.querySelectorAll('details.ed-course[open]').forEach(details => {
    if (!details.contains(event.target)) details.open = false;
  });
});

// Visitor analytics: a hidden same-origin frame on the cloud app records the visit
// (the GitHub Pages origin itself cannot call the cloud API directly).
(function () {
  if (!document.body || !document.body.classList.contains('academic-home')) return;
  if (!/^https?:$/.test(location.protocol)) return;
  var host = location.hostname;
  if (host === 'localhost' || host === '127.0.0.1' || /\.local$/.test(host)) return;
  if (/[?&]notrack=1(?:&|#|$)/.test(location.search + location.hash)) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  var lang = (document.documentElement.lang || 'en').toLowerCase();
  lang = lang.indexOf('zh') === 0 ? 'zh' : lang.indexOf('de') === 0 ? 'de' : 'en';
  var params = new URLSearchParams();
  params.set('sharecode', 'PJ4LH7NOW7');
  params.set('p', location.pathname);
  params.set('l', lang);
  params.set('t', document.title);
  if (document.referrer) params.set('r', document.referrer);
  function inject() {
    var frame = document.createElement('iframe');
    frame.className = 'visit-ping';
    frame.src = 'https://sydmou-inbox.app.workbuddy.host/ping.html?' + params.toString();
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('tabindex', '-1');
    frame.setAttribute('title', '');
    frame.width = '1';
    frame.height = '1';
    document.body.appendChild(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();

// Homepage inbox embeds: keep iframe height and language in sync with the page.
(function () {
  var INBOX_ORIGIN = 'https://sydmou-inbox.app.workbuddy.host';
  function frameFor(source) {
    var frames = document.querySelectorAll('iframe.inbox-frame');
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === source) return frames[i];
    }
    return null;
  }
  function currentLang() {
    var lang = (document.documentElement.lang || 'en').toLowerCase();
    return lang.indexOf('zh') === 0 ? 'zh' : lang.indexOf('de') === 0 ? 'de' : 'en';
  }
  window.addEventListener('message', function (event) {
    if (event.origin !== INBOX_ORIGIN) return;
    var data = event.data || {};
    var frame = frameFor(event.source);
    if (!frame) return;
    if (data.type === 'inbox:height') {
      var height = Number(data.height);
      if (!isFinite(height)) return;
      frame.style.height = Math.max(80, Math.min(2400, Math.ceil(height))) + 'px';
    } else if (data.type === 'inbox:ready') {
      event.source.postMessage({ type: 'inbox:lang', lang: currentLang() }, INBOX_ORIGIN);
      event.source.postMessage({ type: 'inbox:height-request' }, INBOX_ORIGIN);
    }
  });
})();
