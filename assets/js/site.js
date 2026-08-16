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
        if (href === 'wa')    el.href = 'https://wa.me/' + SITE.whatsapp +
                                (SITE.whatsappMessage ? '?text=' + encodeURIComponent(SITE.whatsappMessage) : '');
        if (href === 'raw')   el.href = v;
      }
      if (!el.hasAttribute('data-href-only')) el.textContent = v;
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
      return '<div class="card-img"><img src="' + esc(item.image) + '" alt="' + esc(item.imageAlt || item.title || item.name) + '" loading="lazy" decoding="async"></div>';
    }
    return '<div class="card-img">' + placeholder(label) + '</div>';
  }
  function metaRow(k, v) {
    return v ? '<li><span>' + esc(k) + '</span><b>' + esc(v) + '</b></li>' : '';
  }

  function workCard(w) {
    return '' +
      '<button class="card rv" type="button" data-open-work="' + esc(w.slug) + '">' +
        cardImg(w, 'Photography to follow') +
        '<div class="card-body">' +
          '<span class="status" data-s="' + esc(w.status) + '">' + esc(w.status) + '</span>' +
          '<h3>' + esc(w.title) + '</h3>' +
          (w.summary ? '<p class="sum">' + esc(w.summary) + '</p>' : '') +
          '<ul class="meta">' +
            metaRow('Space', w.space) +
            metaRow('Home', w.homeType) +
            metaRow('Location', w.location) +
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

  var emptyWorks = '<div class="empty"><h3>Work is being photographed</h3>' +
    '<p>We are photographing recently completed rooms. In the meantime we are happy to walk you through the work directly.</p>' +
    '<a class="btn" href="/contact/">Contact us</a></div>';

  var activeWorks   = (typeof WORKS   !== 'undefined' ? WORKS   : []).filter(function (w) { return w.active; });

  renderInto('[data-works-featured]', activeWorks.filter(function (w) { return w.featured; }).slice(0, 3), workCard, emptyWorks);
  renderInto('[data-works-all]', activeWorks, workCard, emptyWorks);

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

  buildFilters('[data-work-filters]', '[data-works-all]', activeWorks,
    function (w) { return [w.space, w.homeType].filter(Boolean); }, workCard);

  /* ---------- Modal ---------- */
  var modal = $('#modal'), lastFocus = null;

  function openModal(html) {
    if (!modal) return;
    lastFocus = document.activeElement;
    $('.modal-content', modal).innerHTML = html;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    var x = $('.modal-x', modal); if (x) x.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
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
    var pb = e.target.closest('[data-open-work]');
    if (pb) {
      var w = activeWorks.filter(function (x) { return x.slug === pb.getAttribute('data-open-work'); })[0];
      if (!w) return;
      openModal(
        '<button class="modal-x" type="button" aria-label="Close">\u2715</button>' +
        (w.image ? '<div class="modal-img"><img src="' + esc(w.image) + '" alt="' + esc(w.imageAlt || w.title) + '"></div>' : '') +
        '<div class="modal-hd">' +
          '<span class="eyebrow on-dark">' + esc(w.space) + (w.homeType ? ' \u00b7 ' + esc(w.homeType) : '') + '</span>' +
          '<h2>' + esc(w.title) + '</h2>' +
          (w.summary ? '<p>' + esc(w.summary) + '</p>' : '') +
        '</div>' +
        '<div class="modal-bd">' +
          block('What was done', (w.details && w.details.length)
            ? '<ul class="mlist">' + w.details.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
          block('Details', factsList([
            ['Space', w.space], ['Home type', w.homeType],
            ['Location', w.location], ['Status', w.status]
          ])) +
          '<div class="mblock"><a class="btn" href="/contact/">Discuss work like this</a></div>' +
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
    // Password managers and autofill can populate hidden inputs.
    // Clear the trap shortly after load so a real person is never blocked.
    var hpField = form.querySelector('[name="oh_xf"]');
    if (hpField) {
      setTimeout(function () { hpField.value = ''; }, 800);
      ['input', 'change'].forEach(function (evt) {
        form.addEventListener(evt, function (e) {
          if (e.target !== hpField) hpField.value = '';
        });
      });
    }

    var statusBox = $('#formStatus');
    var doneBox   = $('#formDone');

    var statusBoxes = [statusBox, $('#formStatusBottom')].filter(Boolean);

    function showStatus(kind, html) {
      statusBoxes.forEach(function (b) {
        b.className = 'f-status ' + kind + ' show';
        b.innerHTML = html;
      });
      // One box sits above the form, one right by the button, so the
      // message is visible wherever the person is looking.
      var near = $('#formStatusBottom') || statusBox;
      if (!near) return;
      try { near.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      catch (e) { near.scrollIntoView(); }
    }

    function clearStatus() {
      statusBoxes.forEach(function (b) { b.className = 'f-status'; b.innerHTML = ''; });
    }

    // Fallback that still captures the lead if the endpoint is unreachable
    function waFallback(payload) {
      if (typeof SITE === 'undefined' || !SITE.whatsapp) return '';
      var lines = ['Hi Open Homes, the website form did not send. My details:'];
      [['Name','name'],['Phone','phone'],['Email','email'],['Location','location'],
       ['Property','propertyType'],['Area','area'],['Budget','budget'],
       ['Package','package'],['Message','message']].forEach(function (pair) {
        if (payload[pair[1]]) lines.push(pair[0] + ': ' + payload[pair[1]]);
      });
      return 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
    }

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
      try {
        handleSubmit();
      } catch (err) {
        // Nothing should reach here, but a silent failure is the worst outcome
        var b = form.querySelector('.f-submit');
        if (b) { b.disabled = false; b.textContent = 'Send enquiry'; }
        showStatus('err',
          'Something went wrong on this page. Please WhatsApp us on ' +
          '<a href="https://wa.me/' + esc(SITE.whatsapp) + '" target="_blank" rel="noopener">' + esc(SITE.phone) + '</a>' +
          ' and we will pick it up from there.' +
          (err && err.message ? '<br><span style="font-size:.8em;opacity:.7">(' + esc(err.message) + ')</span>' : ''));
        if (window.console) console.error('Open Homes form error:', err);
      }
    });

    function handleSubmit() {
      clearStatus();

      // Bot trap. Only a script fills this; browsers cannot autofill it
      // because the field name matches nothing they recognise.
      var hp = form.querySelector('[name="oh_xf"]');
      if (hp && hp.value) {
        if (window.console) console.warn('Open Homes: submission blocked by bot trap.');
        return;
      }

      if (!validate()) {
        showStatus('err', 'Please correct the highlighted fields and send again.');
        var bad = form.querySelector('.f-g.bad input, .f-g.bad select, .f-g.bad textarea');
        if (bad) { bad.focus(); bad.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        return;
      }

      var btn = form.querySelector('.f-submit');
      var label = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      var fd = new FormData(form);
      var payload = {};
      fd.forEach(function (v, k) { if (k !== 'floorplan' && k !== 'oh_xf') payload[k] = v; });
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
        var wa = waFallback(payload);
        showStatus('err',
          'We could not send that from the website. ' +
          (wa ? '<a href="' + wa + '" target="_blank" rel="noopener">Tap here to send it on WhatsApp instead</a>, or call ' : 'Please call or WhatsApp us on ') +
          '<a href="tel:' + esc(SITE.phoneLink) + '">' + esc(SITE.phone) + '</a>.' +
          (err && err.message ? '<br><span style="font-size:.8em;opacity:.7">(' + esc(err.message) + ')</span>' : ''));
      });
    }
  }

  /* ---------- Floating WhatsApp button ----------
     Shown on every page except Contact, where the WhatsApp
     number in the details list already does the job. */
  (function () {
    if (typeof SITE === 'undefined' || !SITE.whatsapp) return;
    var path = window.location.pathname.replace(/\/+$/, '');
    if (/\/contact$/.test(path) || /contact\.html$/.test(path)) return;

    var href = 'https://wa.me/' + SITE.whatsapp +
      (SITE.whatsappMessage ? '?text=' + encodeURIComponent(SITE.whatsappMessage) : '');

    var a = document.createElement('a');
    a.className = 'wa-fab';
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.setAttribute('aria-label', 'Message Open Homes on WhatsApp');
    a.innerHTML =
      '<span class="wa-ico" aria-hidden="true">' +
        '<svg viewBox="0 0 24 24" fill="currentColor">' +
        '<path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.38-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"/>' +
        '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 004.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm0 18.13h-.01a8.2 8.2 0 01-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 01-1.25-4.36c0-4.54 3.7-8.23 8.24-8.23a8.18 8.18 0 015.82 2.42 8.18 8.18 0 012.41 5.82c0 4.54-3.69 8.23-8.23 8.23z"/>' +
        '</svg>' +
      '</span>' +
      '<span class="wa-label">WhatsApp us</span>';
    document.body.appendChild(a);
  })();

  /* ---------- Year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
