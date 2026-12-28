/* meSothing cinematic logo intro: the logo travels from screen centre to its header position. */
(function () {
  var d = document, w = window, self = d.currentScript;
  if (w.__mesoIntro || !d.body) return;
  w.__mesoIntro = true;
  if (w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var nav = w.performance && performance.getEntriesByType('navigation')[0];
  var type = nav ? nav.type : 'navigate';
  var internal = false;
  try { internal = !!d.referrer && new URL(d.referrer).origin === location.origin; } catch (e) {}
  if (type === 'back_forward' || (type !== 'reload' && internal)) return;

  var css = d.createElement('style');
  css.textContent =
    '#meso-intro{position:fixed;inset:0;z-index:2147483647;overflow:hidden;background:transparent}' +
    '#meso-intro .meso-bg{position:absolute;inset:0;background:linear-gradient(145deg,#0b1728 0%,#26334a 48%,#85556a 78%,#d49a65 100%);background-color:#0d1b2e;background-size:cover;background-position:center;background-repeat:no-repeat;animation:meso-out .65s ease 3.2s forwards}' +
    '#meso-intro .meso-logo{position:absolute;z-index:2;object-fit:cover;border-radius:50%;box-shadow:0 0 0 3px rgba(255,218,160,.8),0 0 38px rgba(255,190,112,.65);will-change:left,top,width,height,transform;opacity:0}' +
    '#meso-intro .meso-tag{position:absolute;left:20px;right:20px;top:calc(50% + 94px);text-align:center;color:#fff1dc;font:clamp(17px,3vw,25px) Georgia,serif;letter-spacing:.08em;text-shadow:0 2px 18px #000;animation:meso-rise 1s ease .45s both,meso-out .65s ease 3.2s forwards}' +
    '#meso-intro button{animation:meso-out .65s ease 3.2s forwards;position:absolute;z-index:4;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));min-height:44px;padding:0 20px;border:1px solid #f7efe0;border-radius:999px;background:rgba(13,27,46,.72);color:#f7efe0;font:15px system-ui,sans-serif;cursor:pointer}' +
    '#meso-intro button:focus-visible{outline:3px solid #ffd18a;outline-offset:3px}' +
    '@keyframes meso-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '@keyframes meso-out{to{opacity:0;visibility:hidden}}';

  var el = d.createElement('div');
  el.id = 'meso-intro';
  el.style.visibility = 'hidden';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'meSothing introduction');
  el.setAttribute('data-nosnippet', '');
  el.innerHTML = '<div class="meso-bg"></div><div class="meso-tag">Your Wealth Creator Anudesh</div><button type="button">Skip Intro</button>';

  var photo = self && self.getAttribute('data-bg');
  if (photo) el.querySelector('.meso-bg').style.backgroundImage =
    'linear-gradient(rgba(13,27,46,.48),rgba(13,27,46,.35)),url("' + photo + '")';

  var logo = d.createElement('img');
  logo.className = 'meso-logo';
  logo.src = '/new-logo.PNG';
  logo.alt = '';
  logo.setAttribute('aria-hidden', 'true');
  el.appendChild(logo);

  var timer, targetLogo;
  function done() {
    if (targetLogo) targetLogo.style.visibility = '';
    clearTimeout(timer);
    d.removeEventListener('keydown', onKey);
    el.remove();
    css.remove();
  }
  function onKey(e) { if (e.key === 'Escape') done(); }

  d.head.appendChild(css);
  d.body.appendChild(el);
  el.style.visibility = 'visible';

  var button = el.querySelector('button');
  button.addEventListener('click', done);
  d.addEventListener('keydown', onKey);

  var size = Math.min(116, Math.round(Math.min(w.innerWidth, w.innerHeight) * .28));
  var start = { left: (w.innerWidth - size) / 2, top: (w.innerHeight - size) / 2, width: size, height: size };
  Object.assign(logo.style, { left: start.left + 'px', top: start.top + 'px', width: size + 'px', height: size + 'px' });

  function animateToHeader() {
    var target = d.querySelector('header nav a img[alt="meSothing logo"]');
    if (!target || !logo.animate) return;
    var r = target.getBoundingClientRect();
    targetLogo = target;
    targetLogo.style.visibility = 'hidden';
    logo.animate([
      { left: start.left + 'px', top: start.top + 'px', width: size + 'px', height: size + 'px', transform: 'rotate(-10deg) scale(.92)', opacity: 0 },
      { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', transform: 'rotate(0deg) scale(1)', opacity: 1 }
    ], { duration: 650, delay: 3850, easing: 'cubic-bezier(.18,.78,.22,1)', fill: 'forwards' });
  }
  requestAnimationFrame(function () { requestAnimationFrame(animateToHeader); });
  timer = setTimeout(done, 4550);
})();