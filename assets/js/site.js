// YGIAGAM site behaviour: mobile nav, scroll reveal, gallery lightbox, HUD clock.
(function () {
  // Mobile nav
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // HUD clock readout
  var clock = document.querySelector('[data-clock]');
  if (clock) {
    var tick = function () {
      var d = new Date();
      var p = function (n) { return String(n).padStart(2, '0'); };
      clock.textContent = 'T ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
    };
    tick(); setInterval(tick, 1000);
  }

  // Lightbox for galleries
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.gallery button'));
  if (!buttons.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<img alt=""><div class="cap"></div>' +
    '<button class="close" aria-label="Close">×</button>' +
    '<button class="prev" aria-label="Previous">‹</button>' +
    '<button class="next" aria-label="Next">›</button>';
  document.body.appendChild(box);
  var img = box.querySelector('img');
  var cap = box.querySelector('.cap');
  var current = 0, group = [];

  function show(i) {
    current = (i + group.length) % group.length;
    var b = group[current];
    img.src = b.getAttribute('data-full') || b.querySelector('img').src;
    img.alt = b.querySelector('img').alt;
    var fc = b.querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : '';
  }
  function open(btn) {
    group = Array.prototype.slice.call(btn.closest('.gallery').querySelectorAll('button'));
    show(group.indexOf(btn));
    box.classList.add('open');
    box.querySelector('.close').focus();
  }
  function close() { box.classList.remove('open'); }

  buttons.forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
  box.querySelector('.close').addEventListener('click', close);
  box.querySelector('.prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
