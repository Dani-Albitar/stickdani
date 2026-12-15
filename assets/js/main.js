/* ==========================================================================
   StickDani — Official Website Interactive Controller
   Pure Vanilla JS | Zero External Dependencies | Zero innerHTML | AR + EN
   ========================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'stickdani_site_theme';
  var LANG_KEY = 'stickdani_site_lang';
  var currentLang = 'ar';
  var currentSha = '2fba3481982a6f7cc921bbf17686a7ab8cc9a647aa3a1d8322e8aa20ad794fce';

  var EN_COPY = {
    'skip': 'Skip to main content',
    'brand.sub': 'WhatsApp Sound Stickers',
    'brand.homeAria': 'StickDani — Home',
    'nav.aria': 'Primary navigation',
    'nav.drawerAria': 'Mobile menu',
    'nav.features': 'Features',
    'nav.showcase': 'Screens',
    'nav.how': 'How to Use',
    'nav.trouble': 'Troubleshooting',
    'nav.download': 'Download',
    'nav.faq': 'FAQ',
    'nav.downloadBtn': 'Download',
    'cta.download': 'Download StickDani for Android (APK)',
    'cta.how': 'How does it work?',
    'hero.eyebrow': 'The new generation of animated WhatsApp sound stickers',
    'hero.title': 'Make your WhatsApp stickers [[accent:move and speak with real sound]]',
    'hero.subtitle': '[[latin:StickDani]] packs hundreds of fresh animated Arabic & viral sound stickers at smooth [[num:30 FPS]] with crisp synced audio across [[num:10]] curated categories, plus a full Video & Photo+Voice Studio and seamless support for WhatsApp and WhatsApp Business.',
    'hero.zoomHint': 'Real app captures — click any screen to zoom',
    'meta.stickersLabel': 'Library:',
    'meta.stickersUnit': 'animated sound stickers',
    'meta.packsUnit': 'packs across 10 categories',
    'meta.sizeLabel': 'Size:',
    'p1.t': 'Real sound in every sticker',
    'p1.d': 'Every sticker ships with crisp [[latin:48kHz Ogg/Opus]] audio synced to the animation so tapping it inside WhatsApp plays instantly.',
    'p2.t': 'Smooth 30 FPS animation',
    'p2.d': '100% genuinely animated stickers with zero stutter or static frames, smartly compressed for instant sending.',
    'p3.t': 'Video & Photo+Voice Studio',
    'p3.d': 'Trim any video from your gallery or combine any photo with your voice recording and send straight to WhatsApp in one tap.',
    'p4.t': 'WhatsApp & Business support',
    'p4.d': 'One-time same-phone linking with zero second device needed, plus silent smart auto-routing to your active WhatsApp.',
    'cat.1': 'Movies & Series Clips',
    'cat.2': 'Laughter & Comedy',
    'cat.3': 'Roasts & Comebacks',
    'cat.4': 'Levantine & Egyptian',
    'cat.5': 'Shock & Disbelief',
    'cat.6': 'Talking Cats & Animals',
    'cat.7': 'Trending Reactions',
    'cat.8': 'Funny Rage & Drama',
    'cat.9': 'Cartoon, Anime & Memes',
    'cat.10': 'Greetings & Occasions',
    'feat.eyebrow': 'Engineered for speed & craft',
    'feat.title': 'Everything for sound stickers in one clean app',
    'feat.lead': 'A completely refreshed, duplicate-free library audited by sight and sound, paired with fast on-device creation tools for all Android phones.',
    'f1.t': 'Audited sight & sound categories',
    'f1.d': 'Every sticker is individually verified visually and audibly into its true category with an authentic title and zero duplicates.',
    'f1.c1': '10 verified categories', 'f1.c2': 'Instant search', 'f1.c3': '0% duplicates',
    'f2.t': '30 FPS Video Trimmer Studio',
    'f2.d': 'Pick any clip, trim the funniest seconds, and encode on-device at 30 FPS with synced audio — sent straight to WhatsApp and saved in My Stickers.',
    'f2.c1': 'Precision trim', 'f2.c2': 'Fast on-device engine', 'f2.c3': 'Auto-saved',
    'f3.t': 'Photo + Voice Studio',
    'f3.d': 'Combine any photo with a live voice recording or audio clip to turn it into a playable WhatsApp sound sticker.',
    'f3.c1': 'Voice recorder', 'f3.c2': 'Audio import', 'f3.c3': 'Direct send',
    'f4.t': 'Floating Bubble & Soundboard',
    'f4.d': 'Send sound stickers right over WhatsApp chats via the floating bubble with quick access to Favorites, Recents, and all categories.',
    'f4.c1': 'Floating bubble', 'f4.c2': 'Favorites & Recents', 'f4.c3': 'Instant preview',
    'f5.t': 'Silent Smart WhatsApp Routing',
    'f5.d': 'Link WhatsApp Normal, Business, or both independently; every tap sends straight to your active WhatsApp without repetitive popups.',
    'f5.c1': 'WhatsApp Normal', 'f5.c2': 'WhatsApp Business', 'f5.c3': 'One-tap send',
    'f6.t': 'Light & Dark · Universal Android',
    'f6.d': 'Crisp Light and Dark themes crafted for comfort and tested across Samsung, Xiaomi, Redmi, Realme, Honor, Huawei, Infinix, and Tecno.',
    'f6.c1': 'Light & Dark', 'f6.c2': 'In-place update', 'f6.c3': 'Ad-free',
    'show.eyebrow': 'Inside the app',
    'show.title': 'Real StickDani screens',
    'show.lead': 'Explore packs, the Video & Voice Studio, Soundboard, and WhatsApp Link screens in both Light and Dark modes.',
    'show.t1': 'Packs & Categories', 'show.t2': 'Studio', 'show.t3': 'Soundboard', 'show.t4': 'Link & Account',
    'show.p.tag': 'Fast browsing · 10 categories',
    'show.p.h': 'Full-screen browsing with Frame-0 synced preview',
    'show.p.p': 'The header glides away smoothly as you scroll so you get maximum room to browse, and tapping any sticker plays synced sound immediately.',
    'show.p.b1': '10 verified categories with real titles and instant search.',
    'show.p.b2': 'Zero static filler — 100% animated 30 FPS motion.',
    'show.p.b3': 'Instant Light and Dark theme toggle inside the app.',
    'show.s.tag': 'StickDani Studio · Video & Photo+Voice',
    'show.s.h': 'Create your own sound stickers in seconds',
    'show.s.p': 'Two dedicated modes: Animated Video with precision trimming and Photo+Voice with native 48kHz Ogg/Opus encoding.',
    'show.s.b1': 'Fast hardware-accelerated 30 FPS encoding on-device.',
    'show.s.b2': 'Direct WhatsApp send plus automatic save to My Stickers.',
    'show.s.b3': 'Plays cleanly inside WhatsApp with crystal-clear sound.',
    'show.sb.tag': 'Soundboard & Floating Bubble',
    'show.sb.h': 'Preview sounds and reply in a heartbeat',
    'show.sb.p': 'Tap to audition synced sounds and use the Floating Bubble to send stickers directly while chatting in WhatsApp.',
    'show.sb.b1': 'Quick access to Favorites, Recents, and all categories.',
    'show.sb.b2': 'Compact bubble overlay that opens and minimizes in one tap.',
    'show.sb.b3': 'Instant Frame-0 synced audio playback.',
    'show.ac.tag': 'Same-phone linking & Account',
    'show.ac.h': 'Link WhatsApp Normal or Business on one phone',
    'show.ac.p': 'Streamlined pairing screen with 8-digit code support, independent profiles for Normal & Business, and direct developer support.',
    'show.ac.b1': 'Independent sessions for WhatsApp Normal and Business.',
    'show.ac.b2': 'Clear permission and Floating Bubble controls.',
    'show.ac.b3': 'Direct WhatsApp support from developer Dani Haitham Al-Bitar.',
    'common.light': 'Light Mode', 'common.dark': 'Dark Mode', 'common.copy': 'Copy', 'common.whatsapp': 'Contact on WhatsApp',
    'how.eyebrow': 'Quick start guide',
    'how.title': 'How to use StickDani step by step',
    'how.lead': 'Three simple steps to send, save, and create animated sound stickers right on your phone.',
    'how.t1': '1. Link WhatsApp', 'how.t2': '2. Send & Save', 'how.t3': '3. Create Stickers', 'how.t4': '4. Floating Bubble',
    'how.l1.t': 'Open StickDani & choose WhatsApp',
    'how.l1.d': 'After installing, tap Link WhatsApp and pick WhatsApp Normal or Business (you can link both independently).',
    'how.l2.t': 'Pair with phone number on the same phone',
    'how.l2.d': 'Tap Link with phone number, enter your number, and copy the 8-character code displayed on screen.',
    'how.l3.t': 'Confirm in Linked Devices',
    'how.l3.d': 'Open WhatsApp → Linked Devices → Link a Device → Link with phone number, paste the code, and you are ready once and for all.',
    'how.s1.t': 'Browse categories & preview audio',
    'how.s1.d': 'Pick any of the 10 curated categories or search by phrase, and tap any sticker to preview its sound and animation.',
    'how.s2.t': 'Send with real sound in one tap',
    'how.s2.d': 'Tap Send with Sound to deliver the sticker straight into your WhatsApp chat with full synced audio.',
    'how.s3.t': 'Star to Favorites inside WhatsApp',
    'how.s3.d': 'Tap the sticker inside WhatsApp to play its sound, or Add to Favorites to keep it in your WhatsApp sticker tray forever.',
    'how.st1.t': 'Pick Video or Photo + Voice',
    'how.st1.d': 'Open the Studio tab and choose Animated Video to trim a gallery clip, or Photo + Voice to dub any image.',
    'how.st2.t': 'Trim the best seconds',
    'how.st2.d': 'Adjust the start and end handles to capture the exact punchline and preview your edit.',
    'how.st3.t': 'Send & auto-save to My Stickers',
    'how.st3.d': 'Tap Create & Send to encode at 30 FPS with native 48kHz Ogg/Opus sound, send immediately, and save under My Stickers.',
    'how.b1.t': 'Enable the Floating Bubble',
    'how.b1.d': 'Grant overlay permission once from Account to show the compact StickDani bubble.',
    'how.b2.t': 'Open it right inside WhatsApp',
    'how.b2.d': 'Tap the bubble during any chat to access All, Favorites, Recents, and every category.',
    'how.b3.t': 'Reply with sound instantly',
    'how.b3.d': 'Tap any sticker to send it with sound and jump straight back into your chat.',
    'dl.eyebrow': 'Official direct download',
    'dl.title': 'Download StickDani for Android',
    'dl.lead': 'Official signed release served directly from this site with zero redirects or ads.',
    'dl.forAndroid': 'for Android',
    'dl.trust': 'Officially signed · Ad-free · Seamless in-place update',
    'dl.specVer': 'Version & Library', 'dl.packsWord': 'packs', 'dl.specSize': 'File Size', 'dl.specOs': 'Compatibility',
    'dl.btn': 'Direct Download (APK)',
    'inst.title': 'Quick Android install steps',
    'inst.s1': 'Tap Direct Download (APK) and wait for [[code:StickDani_1.0.0.apk]] to finish downloading.',
    'inst.s2': 'Open the file from Downloads and enable Allow from this source once if prompted by Android.',
    'inst.s3': 'Tap Install or Update, then launch [[latin:StickDani]] to enjoy the complete fresh sound library.',
    'inst.note': '[[strong:Update note:]] Installs cleanly over previous StickDani builds with the same signing key, preserving all your favorites, Studio stickers, and WhatsApp link.',
    'trouble.eyebrow': 'Clear & quick fixes',
    'trouble.title': 'Troubleshooting & Quick Support',
    'trouble.lead': 'Practical tips for the most common Android setups to keep sound stickers and the Floating Bubble running smoothly.',
    'trouble.c1.badge': 'WhatsApp Audio Playback',
    'trouble.c1.title': 'Tap to unmute & update WhatsApp',
    'trouble.c1.desc': 'WhatsApp mutes sound stickers by default until tapped; ensure your WhatsApp app is updated and media volume is turned up.',
    'trouble.c2.badge': 'Network & VPN',
    'trouble.c2.title': 'Stable internet for sticker sound',
    'trouble.c2.desc': 'If a VPN or unstable connection delays WhatsApp audio downloads, verify your connection and tap or resend the sticker.',
    'trouble.c3.badge': 'Battery & Floating Bubble',
    'trouble.c3.title': 'Battery optimization on Samsung & Xiaomi',
    'trouble.c3.desc': 'Add [[latin:StickDani]] to Never Sleeping Apps in battery settings so linking and the Floating Bubble stay active seamlessly.',
    'trouble.c4.badge': 'Install & Updates',
    'trouble.c4.title': 'Safe in-place updates preserving data',
    'trouble.c4.desc': 'Signed with the official [[latin:v1+v2+v3]] key so every update installs cleanly over older builds without losing favorites or Studio stickers.',
    'faq.eyebrow': 'Clear answers',
    'faq.title': 'Frequently Asked Questions',
    'faq.lead': 'Key answers on playing sound stickers in WhatsApp, same-phone linking, Studio audio, and safe updates.',
    'faq.1.q': 'How does sticker sound play inside WhatsApp?',
    'faq.1.a': 'Sound stickers arrive with a small speaker icon; by WhatsApp design they stay muted until the recipient taps the sticker to play the synced audio. Make sure your WhatsApp app is updated.',
    'faq.2.q': 'Do I need a second phone to link WhatsApp?',
    'faq.2.a': 'No. Use Link with phone number right on the same device: copy the 8-character code and confirm it inside WhatsApp → Linked Devices.',
    'faq.3.q': 'Does it support both WhatsApp Normal and Business?',
    'faq.3.a': 'Yes. Each edition has its own independent link, and StickDani silently routes sends to your last active WhatsApp in one tap.',
    'faq.4.q': 'Do custom Studio stickers play real sound in WhatsApp?',
    'faq.4.a': 'Yes 100%. The built-in encoder produces 30 FPS animated WebP with standard 48kHz Ogg/Opus audio for both Video and Photo+Voice stickers.',
    'faq.5.q': 'Will updating erase my favorites or custom stickers?',
    'faq.5.a': 'No. The APK is signed with the same release key so Android updates in-place while preserving all your data.',
    'footer.tagline': 'Animated WhatsApp sound stickers — curated Arabic & viral library, Video & Voice Studio, smooth 30 FPS across Android.',
    'footer.sections': 'Sections',
    'footer.contactTitle': 'Direct Contact & Support',
    'footer.contactDesc': 'For feedback, support, or suggesting new packs, message the developer directly on WhatsApp.',
    'footer.credit': 'Designed & developed by Dani Haitham Al-Bitar'
  };

  var arCache = new WeakMap();

  function renderRich(el, str) {
    while (el.firstChild) el.removeChild(el.firstChild);
    var re = /\[\[(accent|strong|latin|num|code):([^\]]+)\]\]/g;
    var last = 0, m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > last) el.appendChild(document.createTextNode(str.slice(last, m.index)));
      var kind = m[1], val = m[2], node;
      if (kind === 'accent') { node = document.createElement('span'); node.className = 'hero-title__accent'; node.textContent = val; }
      else if (kind === 'strong') { node = document.createElement('strong'); node.textContent = val; }
      else {
        node = document.createElement('bdi');
        node.setAttribute('dir', 'ltr');
        node.className = kind === 'code' ? 'mono-code' : (kind === 'num' ? 'latin-num' : 'latin-inline');
        node.textContent = val;
      }
      el.appendChild(node);
      last = re.lastIndex;
    }
    if (last < str.length) el.appendChild(document.createTextNode(str.slice(last)));
  }

  function snapshotAr(el) {
    if (arCache.has(el)) return;
    var f = document.createDocumentFragment();
    Array.prototype.slice.call(el.childNodes).forEach(function (c) { f.appendChild(c.cloneNode(true)); });
    arCache.set(el, f);
  }

  function getTheme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }

  function applyVariant(group, btn) {
    var img = document.getElementById(group.getAttribute('data-variant-target'));
    var zoom = document.getElementById(group.getAttribute('data-variant-zoom'));
    var src = btn.getAttribute('data-variant-src');
    var cap = currentLang === 'en' ? btn.getAttribute('data-variant-caption-en') : btn.getAttribute('data-variant-caption-ar');
    if (img && src) { img.src = src; if (cap) img.alt = cap; }
    if (zoom && src) { zoom.setAttribute('data-lightbox-src', src); if (cap) zoom.setAttribute('data-lightbox-caption', cap); }
    group.querySelectorAll('.variant-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
  }

  function applyTheme(theme) {
    var dark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var tm = document.querySelector('meta[name="theme-color"]');
    if (tm) tm.setAttribute('content', dark ? '#070B12' : '#F2F9FB');
    var fav = document.getElementById('site-favicon');
    if (fav) fav.setAttribute('href', dark ? './assets/brand/logo-dark.svg' : './assets/brand/logo-light.svg');
    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      img.src = dark ? './assets/brand/logo-dark.svg' : './assets/brand/logo-light.svg';
    });
    var lbl = currentLang === 'en' ? (dark ? 'Light' : 'Dark') : (dark ? 'الوضع الفاتح' : 'الوضع الداكن');
    document.querySelectorAll('[data-theme-label]').forEach(function (el) { el.textContent = lbl; });
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) { btn.setAttribute('aria-pressed', String(dark)); });

    // Sync hero & showcase screens to theme
    var hm = document.getElementById('hero-main-img'), hmz = document.getElementById('hero-main-zoom');
    var hs = document.getElementById('hero-studio-img'), hsz = document.getElementById('hero-studio-zoom');
    var mSrc = dark ? './assets/screens/home-dark.png' : './assets/screens/home-light.png';
    var sSrc = dark ? './assets/screens/studio-dark.png' : './assets/screens/studio-light.png';
    if (hm) hm.src = mSrc; if (hmz) hmz.setAttribute('data-lightbox-src', mSrc);
    if (hs) hs.src = sSrc; if (hsz) hsz.setAttribute('data-lightbox-src', sSrc);

    document.querySelectorAll('[data-theme-sync="screen"]').forEach(function (g) {
      var target = g.querySelector('[data-variant-mode="' + (dark ? 'dark' : 'light') + '"]');
      if (target) applyVariant(g, target);
    });
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    var en = currentLang === 'en';
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', en ? 'ltr' : 'rtl');
    document.title = en ? 'StickDani — Animated WhatsApp Sound Stickers' : 'StickDani — ملصقات واتساب متحركة بالصوت الحقيقي';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      snapshotAr(el);
      if (en && Object.prototype.hasOwnProperty.call(EN_COPY, k)) renderRich(el, EN_COPY[k]);
      else if (!en && arCache.has(el)) {
        while (el.firstChild) el.removeChild(el.firstChild);
        el.appendChild(arCache.get(el).cloneNode(true));
      }
    });
    document.querySelectorAll('[data-lang-label]').forEach(function (el) { el.textContent = en ? 'عربي' : 'EN'; });
    applyTheme(getTheme());
  }

  function initTabs(attr) {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[' + attr + ']'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[' + attr + '-panel]'));
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var val = tab.getAttribute(attr);
        tabs.forEach(function (t) { t.setAttribute('aria-selected', String(t === tab)); });
        panels.forEach(function (p) {
          if (p.getAttribute(attr + '-panel') === val) p.removeAttribute('hidden');
          else p.setAttribute('hidden', '');
        });
      });
    });
  }

  function hydrateReleaseMeta() {
    fetch('./downloads/release-meta.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (m) {
        if (!m) return;
        document.querySelectorAll('[data-meta="version"]').forEach(function (e) { e.textContent = m.version || '1.0'; });
        document.querySelectorAll('[data-meta="sizeLabel"]').forEach(function (e) { e.textContent = m.sizeLabel || '-- MB'; });
        document.querySelectorAll('[data-meta="minAndroid"]').forEach(function (e) { e.textContent = m.minAndroid || 'Android 5.0 – 15'; });
        if (m.stickerCount) {
          document.querySelectorAll('[data-meta="stickerCount"]').forEach(function (e) { e.textContent = String(m.stickerCount); });
        }
        if (m.packCount) {
          document.querySelectorAll('[data-meta="packCount"]').forEach(function (e) { e.textContent = String(m.packCount); });
        }
        if (m.sha256) {
          currentSha = m.sha256;
          var shaEl = document.getElementById('apk-sha256');
          if (shaEl) shaEl.textContent = 'SHA-256: ' + m.sha256;
        }
        if (m.downloadUrl) {
          document.querySelectorAll('[data-download-link]').forEach(function (a) {
            a.setAttribute('href', m.downloadUrl);
            if (m.fileName) a.setAttribute('download', m.fileName);
          });
        }
      })
      .catch(function () {});
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Theme & Lang init
    try {
      if (window.localStorage.getItem(LANG_KEY) === 'en') applyLang('en');
    } catch (e) {}
    applyTheme(getTheme());

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = getTheme() === 'dark' ? 'light' : 'dark';
        try { window.localStorage.setItem(THEME_KEY, next); } catch (e) {}
        applyTheme(next);
      });
    });

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = currentLang === 'en' ? 'ar' : 'en';
        try { window.localStorage.setItem(LANG_KEY, next); } catch (e) {}
        applyLang(next);
      });
    });

    // Header scroll & mobile drawer
    var header = document.getElementById('site-header');
    var navToggle = document.getElementById('nav-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var iMenu = document.getElementById('nav-icon-menu');
    var iClose = document.getElementById('nav-icon-close');
    window.addEventListener('scroll', function () { if (header) header.classList.toggle('is-scrolled', window.scrollY > 10); }, { passive: true });
    if (navToggle && drawer) {
      navToggle.addEventListener('click', function () {
        var open = drawer.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(open));
        if (iMenu) iMenu.style.display = open ? 'none' : 'block';
        if (iClose) iClose.style.display = open ? 'block' : 'none';
      });
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          drawer.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
          if (iMenu) iMenu.style.display = 'block';
          if (iClose) iClose.style.display = 'none';
        });
      });
    }

    initTabs('data-show-tab');
    initTabs('data-how-tab');

    document.querySelectorAll('.variant-switch').forEach(function (g) {
      g.querySelectorAll('.variant-btn').forEach(function (b) {
        b.addEventListener('click', function () { applyVariant(g, b); });
      });
    });

    // FAQ accordion
    document.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });

    // Lightbox
    var lb = document.getElementById('lightbox');
    var lbImg = document.getElementById('lightbox-img');
    var lbCap = document.getElementById('lightbox-caption');
    var lbClose = document.getElementById('lightbox-close');
    function closeLb() { if (lb) { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); } }
    document.querySelectorAll('[data-lightbox-src]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!lb || !lbImg) return;
        lbImg.src = btn.getAttribute('data-lightbox-src');
        if (lbCap) lbCap.textContent = btn.getAttribute('data-lightbox-caption') || '';
        lb.classList.add('is-open');
        lb.setAttribute('aria-hidden', 'false');
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLb);
    if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLb(); });

    // Copy SHA-256
    var copyBtn = document.getElementById('copy-sha-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!currentSha || !navigator.clipboard) return;
        navigator.clipboard.writeText(currentSha).then(function () {
          copyBtn.textContent = currentLang === 'en' ? 'Copied' : 'تم النسخ';
          setTimeout(function () { copyBtn.textContent = currentLang === 'en' ? 'Copy' : 'نسخ'; }, 1600);
        });
      });
    }

    hydrateReleaseMeta();
  });
})();
