/* GT SAS — comportements du site (aucune dépendance, aucun appel à un service tiers) */
(function () {
  'use strict';
  var doc = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- Mode nuit : suit le système tant que le visiteur n'a pas choisi ---- */
  var THEME_KEY = 'gt-theme';
  var themeBtn = $('[data-theme-toggle]');
  var themeMeta = $('meta[name="theme-color"]');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  function storedTheme() {
    try { var t = localStorage.getItem(THEME_KEY); return t === 'dark' || t === 'light' ? t : null; } catch (e) { return null; }
  }
  function applyTheme(t) {
    doc.setAttribute('data-theme', t);
    if (themeMeta) themeMeta.setAttribute('content', t === 'dark' ? '#09141f' : '#ffffff');
    if (themeBtn) themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
  }
  applyTheme(doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      doc.classList.add('theme-anim');
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* stockage indisponible : le choix vaut pour cette page */ }
      window.setTimeout(function () { doc.classList.remove('theme-anim'); }, 400);
    });
  }
  var onSystemChange = function (e) { if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light'); };
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', onSystemChange);
  else if (darkQuery.addListener) darkQuery.addListener(onSystemChange);

  /* ---- En-tête : ombre au défilement ---- */
  var header = $('[data-header]');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Menu mobile ---- */
  var toggle = $('[data-nav-toggle]');
  function setNav(open) {
    doc.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    }
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setNav(!doc.classList.contains('nav-open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && doc.classList.contains('nav-open')) { setNav(false); toggle.focus(); }
    });
    $$('#primary-nav a').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    window.matchMedia('(min-width: 1201px)').addEventListener('change', function (m) { if (m.matches) setNav(false); });
  }

  /* ---- Apparition au défilement ---- */
  var reveals = $$('.reveal');
  $$('[data-stagger]').forEach(function (group) {
    $$('.reveal', group).forEach(function (el, i) { el.style.setProperty('--d', i * 80 + 'ms'); });
  });
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Actualités : filtres ---- */
  var filters = $$('.filter');
  if (filters.length) {
    var cards = $$('[data-category]');
    var empty = $('[data-news-empty]');
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        var shown = 0;
        cards.forEach(function (c) {
          var ok = cat === 'all' || c.getAttribute('data-category') === cat;
          c.hidden = !ok;
          if (ok) shown++;
        });
        if (empty) empty.hidden = shown !== 0;
      });
    });
  }

  /* ---- Vidéo : chargée uniquement au clic (aucun tiers avant consentement implicite) ---- */
  $$('[data-video-src]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = btn.getAttribute('data-video-src');
      var box = btn.parentNode;
      var el;
      if (/\.(mp4|webm)(\?|$)/i.test(src)) {
        el = document.createElement('video');
        el.controls = true; el.autoplay = true; el.src = src;
      } else {
        el = document.createElement('iframe');
        el.src = src; el.title = 'Vidéo de démonstration'; el.allowFullscreen = true;
        el.allow = 'autoplay; encrypted-media; picture-in-picture';
      }
      box.innerHTML = '';
      box.appendChild(el);
    });
  });

  /* ---- Contact : onglets + envoi par la messagerie ---- */
  var form = $('#contact-form');
  if (form) {
    var MODES = {
      contact: { button: 'Envoyer mon message', message: 'Votre message', placeholder: 'Comment pouvons-nous vous aider ?', subject: 'Message depuis le site GT SAS' },
      devis: { button: 'Envoyer ma demande de devis', message: 'Décrivez votre projet', placeholder: 'Objectifs, public visé, fonctionnalités attendues…', subject: 'Demande de devis' },
      partenariat: { button: 'Envoyer ma proposition', message: 'Présentez votre proposition', placeholder: 'Votre structure, vos objectifs et ce que nous pourrions construire ensemble…', subject: 'Proposition de partenariat' }
    };
    var tabs = $$('[role="tab"]', document);
    var mode = 'devis';
    var panel = $('#contact-panel');

    var setMode = function (m, focusTab) {
      if (!MODES[m]) m = 'devis';
      mode = m;
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-mode') === m;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on) { panel.setAttribute('aria-labelledby', t.id); if (focusTab) t.focus(); }
      });
      $$('[data-modes]', form).forEach(function (f) {
        var visible = f.getAttribute('data-modes').split(' ').indexOf(m) !== -1;
        f.hidden = !visible;
        $$('input,select,textarea', f).forEach(function (i) {
          i.disabled = !visible;
          if (i.hasAttribute('data-req')) i.required = visible;
        });
      });
      var cfg = MODES[m];
      $('[data-submit-label]', form).textContent = cfg.button;
      $('[data-message-label]', form).textContent = cfg.message;
      $('#f-message').placeholder = cfg.placeholder;
      var status = $('#form-status'); if (status) status.hidden = true;
    };

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { setMode(t.getAttribute('data-mode')); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); setMode(n.getAttribute('data-mode'), true); }
      });
    });

    var q = new URLSearchParams(location.search).get('type');
    setMode(q || 'devis');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var data = new FormData(form);
      var rows = [
        ['Nom et prénom', data.get('name')],
        ['Organisation', data.get('org')],
        ['Email', data.get('email')],
        ['Téléphone', data.get('phone')],
        ['Objet', data.get('subject')],
        ['Type de projet', data.get('projectType')],
        ['Budget envisagé', data.get('budget')],
        ['Échéance souhaitée', data.get('deadline')],
        ['Lien vers le cahier des charges', data.get('specLink')],
        ['Type de partenariat', data.get('partnerType')]
      ].filter(function (r) { return r[1]; });
      var body = rows.map(function (r) { return r[0] + ' : ' + r[1]; }).join('\n') + '\n\n' + data.get('message') + '\n';
      var subject = MODES[mode].subject + (data.get('name') ? ' — ' + data.get('name') : '');
      var to = form.getAttribute('data-email');
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      var status = $('#form-status');
      if (status) {
        status.hidden = false;
        status.focus();
      }
    });
  }
})();
