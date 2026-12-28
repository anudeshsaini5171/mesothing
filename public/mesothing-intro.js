/* meSothing intro. Load it as the first thing inside <body>:
 *   <script src="/mesothing-intro.js"></script>
 * Optional real photo: add data-bg="/images/township.jpg" to that tag.
 */
(function () {
  var d = document, w = window, self = d.currentScript;
  if (w.__mesoIntro || !d.body) return;
  w.__mesoIntro = true;

  if (w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Skip internal page loads and back/forward; always play on refresh.
  var nav = w.performance && performance.getEntriesByType('navigation')[0];
  var type = nav ? nav.type : 'navigate';
  var internal = false;
  try { internal = !!d.referrer && new URL(d.referrer).origin === location.origin; } catch (e) {}
  if (type === 'back_forward' || (type !== 'reload' && internal)) return;

  // Illustrated dusk township: rows of homes with lit windows.
  function row(base, fill, width, height, lit) {
    var s = '', x = -20, i = 0;
    while (x < 1220) {
      var h = height + (i * 37 % 45), y = base - h;
      s += '<path fill="' + fill + '" d="M' + x + ' 600V' + y + 'h' + width * 0.2 + 'v-18h' + width * 0.5 +
           'v18h' + width * 0.3 + 'V600z"/>';
      if (lit) for (var k = 0; k < 3; k++) {
        if ((i + k) % 4) s += '<rect fill="#ffd18a" x="' + (x + 12 + k * width * 0.28) + '" y="' + (y + 16) + '" width="9" height="14"/>';
      }
      x += width + 8; i++;
    }
    return s;
  }
  var art = '<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<circle cx="860" cy="390" r="70" fill="#ffd9a0" opacity=".8"/>' +
    row(470, '#5b3a52', 70, 60, false) + row(520, '#2d223d', 96, 55, true) + row(580, '#111a2c', 130, 50, true) +
    '</svg>';

  var css = d.createElement('style');
  css.textContent =
    '#meso-intro{position:fixed;inset:0;z-index:2147483647;overflow:hidden;background:linear-gradient(#0d1b2e 0%,#3b2b4d 45%,#c9785d 78%,#e0a458 100%);animation:meso-out .6s ease 2.9s forwards}' +
    '#meso-intro .meso-bg{position:absolute;inset:0;background-color:#0d1b2e;background-size:contain;background-position:center;background-repeat:no-repeat}' +
    '#meso-intro svg{position:absolute;inset:0;width:100%;height:100%}' +
    '#meso-intro .meso-text{position:absolute;left:0;right:0;top:24%;padding:0 20px;text-align:center;color:#f7efe0;font-family:"Cormorant Garamond",Georgia,serif;text-shadow:0 2px 18px rgba(0,0,0,.55)}' +
    '#meso-intro .meso-name{font-size:clamp(3rem,11vw,7rem);line-height:1.1;animation:meso-reveal 1.4s cubic-bezier(.2,.7,.2,1) .35s both}' +
    '#meso-intro .meso-tag{font-size:clamp(1.05rem,3.6vw,1.7rem);margin-top:.6em;animation:meso-rise .8s ease 1.35s both}' +
    '#meso-intro button{position:absolute;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));min-height:44px;padding:0 20px;margin:0;border:1px solid #f7efe0;border-radius:999px;background:rgba(13,27,46,.75);color:#f7efe0;font:15px/1 system-ui,sans-serif;cursor:pointer}' +
    '#meso-intro button:focus-visible{outline:3px solid #ffd18a;outline-offset:3px}' +
    '@keyframes meso-reveal{from{opacity:0;clip-path:inset(0 100% 0 0);transform:translateY(14px)}to{opacity:1;clip-path:inset(0 0 0 0);transform:none}}' +
    '@keyframes meso-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}' +
    '@keyframes meso-out{to{opacity:0;visibility:hidden}}';

  var el = d.createElement('div');
  el.style.visibility = 'hidden';
  el.id = 'meso-intro';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'meSothing introduction');
  el.setAttribute('data-nosnippet', '');
  el.innerHTML = '<div class="meso-bg"></div>' +
    '<div class="meso-text"><div class="meso-name">meSothing</div><div class="meso-tag">Your Wealth Creator Anudesh</div></div>' +
    '<button type="button">Skip Intro</button>';

  var photo = self && self.getAttribute('data-bg');
  if (photo) {
    el.querySelector('.meso-bg').style.backgroundImage =
      'linear-gradient(rgba(13,27,46,.5),rgba(13,27,46,.35)),url("' + photo + '")';
  }

  var timer;
  function flyLogo() {
    var target = d.querySelector('header nav a img[alt="meSothing logo"]');
    if (!target) return;
    var r = target.getBoundingClientRect();
    var size = Math.min(116, Math.round(Math.min(w.innerWidth, w.innerHeight) * .28));
    var start = { left: (w.innerWidth - size) / 2, top: (w.innerHeight - size) / 2 };
    var logo = d.createElement('img');
    logo.src = '/new-logo.PNG';
    logo.alt = '';
    logo.setAttribute('aria-hidden', 'true');
    Object.assign(logo.style, {
      position: 'fixed', zIndex: '2147483647', left: start.left + 'px',
      top: start.top + 'px', width: size + 'px', height: size + 'px',
      objectFit: 'cover', borderRadius: '50%', opacity: '0',
      boxShadow: '0 0 0 3px rgba(255,218,160,.8),0 0 38px rgba(255,190,112,.65)'
    });
    d.body.appendChild(logo);
    target.style.visibility = 'hidden';
    requestAnimationFrame(function () {
      logo.animate([
        { left: start.left + 'px', top: start.top + 'px', width: size + 'px', height: size + 'px', opacity: 0, transform: 'scale(.78)', boxShadow: '0 0 0 0 rgba(255,218,160,0),0 0 0 rgba(255,190,112,0)' },
        { left: (start.left + r.left) / 2 + 'px', top: (start.top + r.top) / 2 + 'px', width: (size + r.width) / 2 + 'px', height: (size + r.height) / 2 + 'px', opacity: 1, transform: 'scale(1.08)', boxShadow: '0 0 0 4px rgba(255,218,160,.9),0 0 48px rgba(255,190,112,.85)' },
        { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', opacity: 1, transform: 'scale(1)', boxShadow: '0 0 0 2px rgba(255,218,160,.55),0 0 20px rgba(255,190,112,.4)' }
      ], { duration: 850, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'forwards' }).onfinish = function () {
        target.style.visibility = '';
        logo.remove();
      };
    });
  }
  function done() {
    clearTimeout(timer);
    d.removeEventListener('keydown', onKey);
    el.remove();
    css.remove();
    flyLogo();
  }
  function onKey(e) { if (e.key === 'Escape') done(); }

  d.head.appendChild(css);
  d.body.appendChild(el);
  el.style.visibility = 'visible';
  var button = el.querySelector('button');
  button.addEventListener('click', done);
  button.focus({ preventScroll: true });
  d.addEventListener('keydown', onKey);
  timer = setTimeout(done, 3500);
})();
