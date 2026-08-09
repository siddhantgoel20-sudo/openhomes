/* ============================================================
   OPEN HOMES: site behaviour
   You should not need to edit this file. Content lives in data.js
   ============================================================ */
(function () {
  'use strict';

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };

  /* ---------- Header ---------- */
  var hdr = $('.hdr');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('stuck', window.scrollY > 12); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var burger = $('.burger'), mnav = $('.mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    $$('a', mnav).forEach(function (a) {
      a.addEventListener('click', function () {
        mnav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Contact details injection ---------- */
  if (typeof SITE !== 'undefined') {
    $$('[data-site]').forEach(function (el) {
      var k = el.getAttribute('data-site');
      var v = SITE[k];
      if (!v) { var h = el.closest('[data-hide-if-empty]'); if (h) h.style.display = 'none'; return; }
      if (el.tagName === 'A') {
        var href = el.getAttribute('data-href');
        if (href === 'tel')   el.href = 'tel:' + SITE.phoneLink;
        if (href === 'mail')  el.href = 'mailto:' + SITE.email;
        if (href === 'wa')    el.href = 'https://wa.me/' + SITE.whatsapp;
        if (href === 'raw')   el.href = v;
      }
      if (!el.hasAttribute('data-href-only')) el.textContent = v;
    });
    $$('[data-portrait]').forEach(function (el) {
      var src = (SITE.images || {})[el.getAttribute('data-portrait')];
      if (!src) return;
      var alt = el.getAttribute('data-alt') || '';
      el.innerHTML = '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">';
    });
    $$('[data-social]').forEach(function (el) {
      var v = SITE[el.getAttribute('data-social')];
      if (!v) { el.style.display = 'none'; } else { el.href = v; }
    });
  }

  /* ---------- Scroll reveal ----------
     Must be callable again after cards are injected, otherwise
     generated elements stay at opacity 0 forever. */
  var revealIO = null;
  if ('IntersectionObserver' in window) {
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  }

  function observeReveals(root) {
    var els = $$('.rv:not(.in)', root || document);
    if (!revealIO) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    els.forEach(function (el) { revealIO.observe(el); });
  }
  observeReveals();

  /* ---------- Packages ---------- */
  var pkgWrap = $('[data-packages]');
  if (pkgWrap && typeof PACKAGES !== 'undefined') {
    var active = PACKAGES.filter(function (p) { return p.active; });

    pkgWrap.innerHTML = active.map(function (p, i) {
      var pid = 'spec-' + i;
      return '' +
        '<article class="pkg' + (p.featured ? ' feat' : '') + '">' +
          '<span class="tier">' + (p.featured ? 'Most enquired' : 'Package') + '</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<div class="price">' + esc(p.price) + '</div>' +
          '<div class="basis">' + esc(p.basis) + '</div>' +
          '<p class="pos">' + esc(p.positioning) + '</p>' +
          '<button class="pkg-toggle" type="button" aria-expanded="false" aria-controls="' + pid + '">' +
            '<span>What is included</span><span class="ico" aria-hidden="true"></span>' +
          '</button>' +
          '<div class="pkg-spec" id="' + pid + '" hidden>' +
            '<ul>' + p.specs.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
            '<div class="pkg-close-wrap">' +
              '<button class="pkg-close" type="button">Close ' + esc(p.name) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="pkg-cta"><a class="tlink" href="/contact/">Enquire about ' + esc(p.name) + ' \u2192</a></div>' +
        '</article>';
    }).join('');

    var isWide = function () {
      return window.matchMedia && window.matchMedia('(min-width: 901px)').matches;
    };

    function setOpen(article, open) {
      var btn   = $('.pkg-toggle', article);
      var panel = $('.pkg-spec', article);
      if (!btn || !panel) return;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { panel.removeAttribute('hidden'); } else { panel.setAttribute('hidden', ''); }
      article.classList.toggle('open', open);
    }

    pkgWrap.addEventListener('click', function (e) {
      var closeBtn = e.target.closest('.pkg-close');
      if (closeBtn) {
        var art = closeBtn.closest('.pkg');
        if (isWide()) {
          // columns sit side by side, so they open and close together
          $$('.pkg', pkgWrap).forEach(function (a) { setOpen(a, false); });
        } else {
          setOpen(art, false);
        }
        var top = art.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: top, behavior: 'smooth' });
        return;
      }

      var t = e.target.closest('.pkg-toggle');
      if (!t) return;
      var article = t.closest('.pkg');
      var willOpen = t.getAttribute('aria-expanded') !== 'true';

      if (isWide()) {
        // parallel columns: all four move as one
        $$('.pkg', pkgWrap).forEach(function (a) { setOpen(a, willOpen); });
      } else {
        // stacked on a phone: one at a time
        $$('.pkg', pkgWrap).forEach(function (a) { if (a !== article) setOpen(a, false); });
        setOpen(article, willOpen);
      }
    });

    // Crossing the breakpoint mid-session would leave a mixed state
    if (window.matchMedia) {
      var mq = window.matchMedia('(min-width: 901px)');
      var onChange = function () { $$('.pkg', pkgWrap).forEach(function (a) { setOpen(a, false); }); };
      mq.addEventListener ? mq.addEventListener('change', onChange) : mq.addListener(onChange);
    }
  }

  /* ---------- Cards ---------- */
  function placeholder(label) {
    return '<div class="ph"><span>' + esc(label) + '</span></div>';
  }
  function cardImg(item, label) {
    if (item.image) {
      return '<div class="card-img"><img src="' + esc(item.image) + '" alt="' + esc(item.imageAlt || item.name || item.title) + '" loading="lazy" decoding="async"></div>';
    }
    return '<div class="card-img">' + placeholder(label) + '</div>';
  }
  function metaRow(k, v) {
    return v ? '<li><span>' + esc(k) + '</span><b>' + esc(v) + '</b></li>' : '';
  }

  function projectCard(p) {
    return '' +
      '<button class="card rv" type="button" data-open-project="' + esc(p.slug) + '">' +
        cardImg(p, 'Photography to follow') +
        '<div class="card-body">' +
          '<span class="status" data-s="' + esc(p.status) + '">' + esc(p.status) + '</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          (p.summary ? '<p class="sum">' + esc(p.summary) + '</p>' : '') +
          '<ul class="meta">' +
            metaRow('Location', p.location) +
            metaRow('Type', p.type) +
            metaRow('Area', p.area) +
            metaRow('Package', p.package) +
            metaRow('Scope', p.scope) +
          '</ul>' +
        '</div>' +
      '</button>';
  }

  function designCard(d) {
    return '' +
      '<button class="card rv" type="button" data-open-design="' + esc(d.slug) + '">' +
        cardImg(d, 'Photography to follow') +
        '<div class="card-body">' +
          '<span class="status" data-s="' + esc(d.status) + '">' + esc(d.status) + '</span>' +
          '<h3>' + esc(d.title) + '</h3>' +
          (d.description ? '<p class="sum">' + esc(d.description) + '</p>' : '') +
          '<ul class="meta">' +
            metaRow('Space', d.space) +
            metaRow('Style', d.style) +
            metaRow('Suits', d.homeType) +
            metaRow('Package', d.package) +
          '</ul>' +
        '</div>' +
      '</button>';
  }

  function renderInto(sel, items, tpl, emptyHTML) {
    var host = $(sel);
    if (!host) return;
    if (!items.length) { host.outerHTML = emptyHTML; return; }
    host.innerHTML = items.map(tpl).join('');
    observeReveals(host);
  }

  var emptyProjects = '<div class="empty"><h3>Project stories are being prepared</h3>' +
    '<p>We are photographing and writing up recently completed homes. In the meantime we are happy to walk you through the work directly.</p>' +
    '<a class="btn" href="/contact/">Contact us</a></div>';

  var emptyDesigns = '<div class="empty"><h3>The library is being built</h3>' +
    '<p>We are adding design ideas across living rooms, kitchens, wardrobes and bathrooms. Tell us what you have in mind and we will send references.</p>' +
    '<a class="btn" href="/contact/">Contact us</a></div>';

  var activeProjects = (typeof PROJECTS !== 'undefined' ? PROJECTS : []).filter(function (p) { return p.active; });
  var activeDesigns  = (typeof DESIGNS  !== 'undefined' ? DESIGNS  : []).filter(function (d) { return d.active; });

  renderInto('[data-projects-featured]', activeProjects.filter(function (p) { return p.featured; }).slice(0, 3), projectCard, emptyProjects);
  renderInto('[data-projects-all]', activeProjects, projectCard, emptyProjects);
  renderInto('[data-designs-all]', activeDesigns, designCard, emptyDesigns);

  /* ---------- Filters ---------- */
  function buildFilters(hostSel, gridSel, items, keyFn, tpl) {
    var host = $(hostSel), grid = $(gridSel);
    if (!host || !grid || items.length < 4) { if (host) host.style.display = 'none'; return; }
    var vals = [];
    items.forEach(function (i) {
      keyFn(i).forEach(function (v) { if (v && vals.indexOf(v) === -1) vals.push(v); });
    });
    if (vals.length < 2) { host.style.display = 'none'; return; }
    host.innerHTML = '<button type="button" aria-pressed="true" data-f="*">All</button>' +
      vals.map(function (v) { return '<button type="button" aria-pressed="false" data-f="' + esc(v) + '">' + esc(v) + '</button>'; }).join('');
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]'); if (!b) return;
      $$('button', host).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var f = b.getAttribute('data-f');
      var next = f === '*' ? items : items.filter(function (i) { return keyFn(i).indexOf(f) > -1; });
      grid.innerHTML = next.map(tpl).join('');
      $$('.rv', grid).forEach(function (el) { el.classList.add('in'); });
      observeReveals(grid);
    });
  }

  buildFilters('[data-project-filters]', '[data-projects-all]', activeProjects,
    function (p) { return (p.tags || []).concat([p.type, p.package]).filter(Boolean); }, projectCard);

  buildFilters('[data-design-filters]', '[data-designs-all]', activeDesigns,
    function (d) { return [d.space, d.style].filter(Boolean); }, designCard);

  /* ---------- Modal ---------- */
  var modal = $('#modal'), lastFocus = null;

  function openModal(html) {
    if (!modal) return;
    lastFocus = document.activeElement;
    $('.modal-content', modal).innerHTML = html;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    var x = $('.modal-x', modal); if (x) x.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('.modal-x')) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  function block(title, html) {
    return html ? '<div class="mblock"><h3>' + esc(title) + '</h3>' + html + '</div>' : '';
  }
  function chips(arr, hl) {
    if (!arr || !arr.length) return '';
    return '<div class="chips">' + arr.map(function (t) {
      return '<span class="chip' + (hl ? ' hl' : '') + '">' + esc(t) + '</span>';
    }).join('') + '</div>';
  }
  function factsList(rows) {
    var out = rows.filter(function (r) { return r[1]; })
      .map(function (r) { return '<li><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></li>'; }).join('');
    return out ? '<ul class="facts">' + out + '</ul>' : '';
  }

  document.addEventListener('click', function (e) {
    var pb = e.target.closest('[data-open-project]');
    if (pb) {
      var p = activeProjects.filter(function (x) { return x.slug === pb.getAttribute('data-open-project'); })[0];
      if (!p) return;
      openModal(
        '<button class="modal-x" type="button" aria-label="Close">✕</button>' +
        '<div class="modal-hd">' +
          '<span class="eyebrow on-dark">' + esc(p.status) + (p.location ? ' · ' + esc(p.location) : '') + '</span>' +
          '<h2>' + esc(p.name) + '</h2>' +
          (p.summary ? '<p>' + esc(p.summary) + '</p>' : '') +
        '</div>' +
        '<div class="modal-bd">' +
          block('Project facts', factsList([
            ['Location', p.location], ['Property type', p.type], ['Area', p.area],
            ['Package', p.package], ['Scope', p.scope], ['Status', p.status]
          ])) +
          block('The brief', p.brief ? '<p>' + esc(p.brief) + '</p>' : '') +
          block('The challenge', p.challenge ? '<p>' + esc(p.challenge) + '</p>' : '') +
          block('Design decisions', chips(p.design)) +
          block('Sourcing', chips(p.sourcing)) +
          block('Execution', chips(p.execution)) +
          block('Distinctive detail', p.highlight ? '<p>' + esc(p.highlight) + '</p>' : '') +
          '<div class="mblock"><a class="btn" href="/contact/">Discuss a home like this</a></div>' +
        '</div>'
      );
      return;
    }

    var db = e.target.closest('[data-open-design]');
    if (db) {
      var d = activeDesigns.filter(function (x) { return x.slug === db.getAttribute('data-open-design'); })[0];
      if (!d) return;
      var q = '/contact/?design=' + encodeURIComponent(d.title);
      openModal(
        '<button class="modal-x" type="button" aria-label="Close">✕</button>' +
        '<div class="modal-hd">' +
          '<span class="eyebrow on-dark">' + esc(d.space) + ' · ' + esc(d.status) + '</span>' +
          '<h2>' + esc(d.title) + '</h2>' +
          (d.description ? '<p>' + esc(d.description) + '</p>' : '') +
        '</div>' +
        '<div class="modal-bd">' +
          block('Details', factsList([
            ['Space', d.space], ['Style', d.style], ['Suits', d.homeType],
            ['Indicative package', d.package], ['Sourcing route', d.sourcing], ['Status', d.status]
          ])) +
          block('Key materials', chips(d.materials)) +
          block('What can be adapted', chips(d.adaptable, true)) +
          '<div class="mblock"><p class="note">This design is inspiration, not a fixed product. It will be adapted to the dimensions and requirements of your home.</p></div>' +
          '<div class="mblock"><a class="btn" href="' + q + '">Adapt this design</a></div>' +
        '</div>'
      );
    }
  });

  /* ---------- Hero showcase carousel ---------- */
  var stage = $('[data-showcase]');
  if (stage && typeof SHOWCASE !== 'undefined' && SHOWCASE.length) {
    var slides = SHOWCASE;
    var idx = 0, timer = null;
    var DWELL = 3600;

    var arrow = function (dir) {
      var d = dir === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6';
      return '<button type="button" class="showcase-nav ' + dir + '" data-step="' +
             (dir === 'prev' ? -1 : 1) + '" aria-label="' +
             (dir === 'prev' ? 'Previous image' : 'Next image') + '">' +
             '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg></button>';
    };

    stage.innerHTML =
      slides.map(function (s2, i) {
        var lazy = (i === 0 ? '' : ' loading="lazy"');
        return '<div class="showcase-slide' + (i === 0 ? ' on' : '') + '" data-i="' + i + '">' +
                 '<img class="showcase-bg" src="' + esc(s2.image) + '" alt=""' + lazy + ' aria-hidden="true" decoding="async">' +
                 '<img class="showcase-fg" src="' + esc(s2.image) + '" alt="' + esc(s2.alt || '') + '"' + lazy + ' decoding="async">' +
                 (s2.caption ? '<div class="showcase-cap"><span>' + esc(s2.caption) + '</span></div>' : '') +
               '</div>';
      }).join('') +
      (slides.length > 1
        ? arrow('prev') + arrow('next') +
          '<div class="showcase-dots" role="tablist" aria-label="Showcase">' +
            slides.map(function (s2, i) {
              return '<button type="button" role="tab" data-go="' + i + '"' +
                     ' aria-selected="' + (i === 0) + '"' +
                     ' aria-label="' + esc(s2.caption || ('Slide ' + (i + 1))) + '"></button>';
            }).join('') +
          '</div>'
        : '');

    var slideEls = $$('.showcase-slide', stage);
    var dotEls   = $$('.showcase-dots button', stage);

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slideEls.forEach(function (el, i) { el.classList.toggle('on', i === idx); });
      dotEls.forEach(function (el, i) { el.setAttribute('aria-selected', String(i === idx)); });
    }
    function start() {
      if (slides.length < 2) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stop();
      timer = setInterval(function () { show(idx + 1); }, DWELL);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    stage.addEventListener('click', function (e) {
      var step = e.target.closest('[data-step]');
      if (step) { show(idx + parseInt(step.getAttribute('data-step'), 10)); start(); return; }
      var b = e.target.closest('[data-go]');
      if (!b) return;
      show(parseInt(b.getAttribute('data-go'), 10));
      start();
    });

    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft')  { show(idx - 1); start(); }
      if (e.key === 'ArrowRight') { show(idx + 1); start(); }
    });
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', start);
    stage.addEventListener('focusin', stop);
    stage.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', function () {
      document.hidden ? stop() : start();
    });
    start();
  }

  /* ---------- Contact form ---------- */
  var form = $('#enquiry');
  if (form) {
    // Prefill from ?design=
    var params = new URLSearchParams(window.location.search);
    var design = params.get('design');
    if (design) {
      var msg = form.querySelector('[name="message"]');
      if (msg && !msg.value) msg.value = 'I am interested in adapting this design: ' + design;
    }

    var statusBox = $('#formStatus');
    var doneBox   = $('#formDone');

    function setError(group, on, text) {
      group.classList.toggle('bad', on);
      var input = group.querySelector('input,select,textarea');
      if (input) input.setAttribute('aria-invalid', on ? 'true' : 'false');
      if (on && text) { var e = group.querySelector('.f-err'); if (e) e.textContent = text; }
    }

    function validate() {
      var ok = true;
      $$('.f-g', form).forEach(function (g) { setError(g, false); });

      var name = form.querySelector('[name="name"]');
      if (!name.value.trim()) { setError(name.closest('.f-g'), true, 'Enter your name'); ok = false; }

      var phone = form.querySelector('[name="phone"]');
      var digits = phone.value.replace(/\D/g, '');
      if (digits.length < 10) { setError(phone.closest('.f-g'), true, 'Enter a valid phone number'); ok = false; }

      var email = form.querySelector('[name="email"]');
      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        setError(email.closest('.f-g'), true, 'Enter a valid email address'); ok = false;
      }

      var file = form.querySelector('[name="floorplan"]');
      if (file && file.files && file.files[0] && file.files[0].size > 4 * 1024 * 1024) {
        setError(file.closest('.f-g'), true, 'File must be under 4 MB'); ok = false;
      }
      return ok;
    }

    function readFile(file) {
      return new Promise(function (res, rej) {
        var r = new FileReader();
        r.onload = function () { res(String(r.result).split(',')[1]); };
        r.onerror = function () { rej(new Error('read')); };
        r.readAsDataURL(file);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (statusBox) statusBox.className = 'f-status';

      // Honeypot: bots fill this, humans never see it
      if (form.querySelector('[name="company"]').value) return;

      if (!validate()) {
        if (statusBox) {
          statusBox.className = 'f-status err show';
          statusBox.textContent = 'Please correct the highlighted fields and send again.';
        }
        var bad = form.querySelector('.f-g.bad input, .f-g.bad select, .f-g.bad textarea');
        if (bad) bad.focus();
        return;
      }

      var btn = form.querySelector('.f-submit');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      var fd = new FormData(form);
      var payload = {};
      fd.forEach(function (v, k) { if (k !== 'floorplan' && k !== 'company') payload[k] = v; });
      payload.submittedAt = new Date().toISOString();
      payload.page = window.location.href;

      var fileInput = form.querySelector('[name="floorplan"]');
      var filePromise = (fileInput && fileInput.files && fileInput.files[0])
        ? readFile(fileInput.files[0]).then(function (b64) {
            payload.fileName = fileInput.files[0].name;
            payload.fileType = fileInput.files[0].type;
            payload.fileData = b64;
          })
        : Promise.resolve();

      filePromise.then(function () {
        var endpoint = (typeof SITE !== 'undefined' && SITE.formEndpoint) ? SITE.formEndpoint : '';
        if (!endpoint) {
          throw new Error('no-endpoint');
        }
        return fetch(endpoint, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
      }).then(function () {
        form.style.display = 'none';
        if (statusBox) statusBox.className = 'f-status';
        if (doneBox) doneBox.classList.add('show');
        doneBox && doneBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).catch(function (err) {
        btn.disabled = false;
        btn.textContent = label;
        if (statusBox) {
          statusBox.className = 'f-status err show';
          statusBox.innerHTML = err && err.message === 'no-endpoint'
            ? 'The enquiry form is not connected yet. Please call or WhatsApp us on <a href="tel:' + esc(SITE.phoneLink) + '">' + esc(SITE.phone) + '</a>.'
            : 'We could not send that. Please try again, or WhatsApp us on <a href="https://wa.me/' + esc(SITE.whatsapp) + '">' + esc(SITE.phone) + '</a>.';
        }
      });
    });
  }

  /* ---------- Year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
