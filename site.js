/* =====================================================================
   site.js – gemeinsam für alle Seiten von silberschweif.ch
   1) Social-Media-Links (zentral gepflegt)
   2) Herkunft (UTM) merken, an Lemon-Squeezy-Links anhängen, Klicks melden
   Reines Vanilla-JS, funktioniert auch lokal im file://-Modus.
   ===================================================================== */
(function () {
  'use strict';

  /* ===== 1. SOCIAL-MEDIA-LINKS: NUR HIER ÄNDERN =====
     Ändert sich eine Adresse, genügt es, die url hier anzupassen.
     Alle Kacheln und Footer mit data-social werden daraus befüllt. */
  var SOCIAL = [
    {
      id: 'tiktok', name: 'TikTok',
      url: 'https://www.tiktok.com/@jdsilberschweif',
      d: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'
    },
    {
      id: 'instagram', name: 'Instagram',
      url: 'https://www.instagram.com/jdsilberschweif/',
      d: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM7 4a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zM12 7a5 5 0 1 1 0 10a5 5 0 1 1 0-10zM12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM17.5 5.25a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 1 1 0-2.5z'
    },
    {
      id: 'facebook', name: 'Facebook',
      url: 'https://www.facebook.com/JDSilberschweif',
      d: 'M14 8.5V6.6c0-.8.2-1.3 1.4-1.3H17V2.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5v3.4h2.8V22H14V11.9h2.8l.4-3.4H14z'
    },
    {
      id: 'youtube', name: 'YouTube',
      url: 'https://www.youtube.com/@J.D.Silberschweif',
      d: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6z'
    }
  ];

  function socialIcon(s) {
    var label = 'J. D. Silberschweif auf ' + s.name;
    return '<a class="social-icon social-icon--' + s.id + '" href="' + s.url + '"' +
      ' target="_blank" rel="noopener" aria-label="' + label + '" title="' + s.name + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path fill-rule="evenodd" d="' + s.d + '"/></svg></a>';
  }

  var socialHTML = SOCIAL.map(socialIcon).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-social]'), function (el) {
    el.innerHTML = socialHTML;
  });

  /* ===== 2. HERKUNFT (UTM) MERKEN ===== */
  var SPEICHER = 'sw_utm';
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];

  function gespeichert() {
    try { return JSON.parse(sessionStorage.getItem(SPEICHER)) || null; } catch (e) { return null; }
  }

  var params = new URLSearchParams(window.location.search);
  var neu = {}, hatNeue = false;
  UTM_KEYS.forEach(function (k) {
    var v = params.get(k);
    if (v) { neu[k] = v; hatNeue = true; }
  });
  // nur überschreiben, wenn die URL neue UTM-Werte mitbringt
  if (hatNeue) {
    try { sessionStorage.setItem(SPEICHER, JSON.stringify(neu)); } catch (e) { /* privater Modus */ }
  }
  var utm = hatNeue ? neu : (gespeichert() || {});
  var quelle = utm.utm_source || 'direkt';
  var medium = utm.utm_medium || 'keins';
  window.swHerkunft = { quelle: quelle, medium: medium, kampagne: utm.utm_campaign || '' };

  /* ===== 3. LEMON-SQUEEZY-LINKS MIT HERKUNFT ERGÄNZEN =====
     Bestehende Parameter (z. B. embed=1) bleiben erhalten. */
  var LEMON = 'a[href*="lemonsqueezy.com"]';
  Array.prototype.forEach.call(document.querySelectorAll(LEMON), function (a) {
    try {
      var u = new URL(a.href);
      u.searchParams.set('checkout[custom][quelle]', quelle);
      u.searchParams.set('checkout[custom][medium]', medium);
      a.href = u.toString();
    } catch (e) { /* ungültige URL: Link unverändert lassen */ }
  });

  /* ===== 4. KLICK AUF LEMON-SQUEEZY MELDEN =====
     GA4 läuft über den Google Tag Manager: Das Ereignis geht immer in den
     dataLayer, gtag() wird bewusst nicht verwendet. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest(LEMON) : null;
    if (!a) return;
    var gratis = a.classList.contains('lemonsqueezy-button-gratis');
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'geschenk_klick',
      buch: a.getAttribute('data-buch') || 'unbekannt',
      quelle: quelle,
      typ: gratis ? 'gratis' : 'kauf'
    });
    // zusätzlich an GoatCounter (zählt auch ohne Cookie-Zustimmung)
    var lemonBuch = a.getAttribute('data-buch') || buchVon(a);
    goatEreignis('klick/lemon-' + (gratis ? 'gratis' : 'kauf') + '/' + lemonBuch,
      (gratis ? 'Gratis-Download ' : 'Kauf Lemon ') + '(' + lemonBuch + ')');

    /* ===== 5. GRATIS-BUTTONS ALS POPUP ÖFFNEN =====
       lemon.js öffnet das Popup nur für .lemonsqueezy-button. Die Gratis-Buttons
       haben eine eigene Klasse (eigenes Design), deshalb hier selbst öffnen. */
    if (gratis) {
      e.preventDefault();
      var LS = window.LemonSqueezy;
      if (LS && LS.Url && typeof LS.Url.Open === 'function') {
        LS.Url.Open(a.href);
      } else {
        // lemon.js nicht geladen: normale Checkout-Seite ohne Popup-Modus
        try {
          var u = new URL(a.href);
          u.searchParams.delete('embed');
          window.location.href = u.toString();
        } catch (err) { window.location.href = a.href; }
      }
    }
  }, true);

  /* ===== 6. KLICK AUF EXTERNE BUCHSHOPS MELDEN =====
     Erkennung über den Hostnamen, damit neue Links automatisch erfasst werden.
     Lemon Squeezy läuft nur über geschenk_klick (oben), nie doppelt.
     Die Navigation wird nicht blockiert: Das Event geht vor dem Öffnen raus. */
  var SHOPS = [
    ['amazon', /(^|\.)amazon\./],
    ['bod', /(^|\.)bod\./],
    ['orellfuessli', /(^|\.)orellfuessli\./],
    ['thalia', /(^|\.)thalia\./],
    ['exlibris', /(^|\.)exlibris\./],
    // Hörbuch / Video
    ['spotify', /(^|\.)spotify\.com$/],
    ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/],
    // Leseförderung (Quiz-Plattformen)
    ['antolin', /(^|\.)antolin\.westermann\.de$|(^|\.)antolin\.de$/],
    ['lepion', /(^|\.)lepion\.de$/],
    // weitere Buchshops → 'andere'
    ['andere', /(^|\.)(weltbild|hugendubel|buecher|books|buch7|osiander|lehmanns|morawa|ebook|kobo|tolino|buchhaus|buchhandlung|genialokal|mayersche|libri)\.|^books\.apple\.com$|^play\.google\.com$/]
  ];

  function shopVon(host) {
    host = host.toLowerCase();
    for (var i = 0; i < SHOPS.length; i++) {
      if (SHOPS[i][1].test(host)) return SHOPS[i][0];
    }
    return null; // kein Buchshop (z. B. Spotify, WhatsApp)
  }

  function buchVon(a) {
    var b = a.getAttribute('data-buch');
    if (!b) {
      var halter = a.closest('[data-buch]');
      if (halter) b = halter.getAttribute('data-buch');
    }
    if (b) return b;
    var pfad = window.location.pathname.toLowerCase();
    if (/piraten|meerjungfrau|ayana2/.test(pfad)) return 'ayana2';
    if (/ayana1/.test(pfad)) return 'ayana';
    if (/einhorn|prinzessin/.test(pfad)) return 'ayana';
    if (/zelda|alexan/.test(pfad)) return 'alexan';
    return 'unbekannt';
  }

  function versionVon(a, shop) {
    if (shop === 'spotify') return 'hoerbuch';
    if (shop === 'youtube') return 'youtube';
    if (shop === 'antolin' || shop === 'lepion') return 'quiz';
    // am Link selbst oder an einem umgebenden Element (z. B. BoD-Widget)
    var halter = a.closest('[data-version]');
    if (halter) return halter.getAttribute('data-version');
    var t = ((a.textContent || '') + ' ' + a.href).toLowerCase();
    if (/booksample|leseprobe|look-inside/.test(t)) return 'leseprobe';
    if (/e-?book|epub|kindle/.test(t)) return 'ebook';
    if (/hardcover|gebunden|festeinband/.test(t)) return 'hardcover';
    if (/taschenbuch|paperback/.test(t)) return 'taschenbuch';
    if (/illustriert/.test(t)) return 'illustriert';
    return 'unbekannt';
  }

  function shopMelden(el, shop, version) {
    var buch = buchVon(el);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'shop_klick',
      buch: buch,
      shop: shop,
      version: version,
      quelle: quelle
    });
    // zusätzlich an GoatCounter (zählt auch ohne Cookie-Zustimmung)
    goatEreignis('klick/' + shop + '/' + buch, 'Klick ' + shop + ' (' + buch + ', ' + version + ')');
  }

  function shopKlick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // nur Mittelklick
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.matches(LEMON)) return;
    var host;
    try { host = new URL(a.href, window.location.href).hostname; } catch (err) { return; }
    var shop = shopVon(host);
    if (!shop) return;
    shopMelden(a, shop, versionVon(a, shop));
  }
  document.addEventListener('click', shopKlick, true);
  document.addEventListener('auxclick', shopKlick, true);

  // Formulare zu externen Plattformen (z. B. Lepion-Suche: kein direkter Buch-Link)
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || f.tagName !== 'FORM') return;
    var host;
    try { host = new URL(f.getAttribute('action') || '', window.location.href).hostname; } catch (err) { return; }
    if (host === window.location.hostname) return;
    var shop = shopVon(host);
    if (!shop) return;
    shopMelden(f, shop, shop === 'antolin' || shop === 'lepion' ? 'quiz' : 'unbekannt');
  }, true);

  /* ===== 7. VIDEOS UND HÖRPROBEN MELDEN =====
     medien_start = erster Start pro Medium und Seitenaufruf,
     medien_ende  = bis zum Schluss abgespielt (einmal pro Seitenaufruf).
     Parameter: medien_typ (video/hoerprobe), medien_name (Dateiname ohne Endung),
     buch, quelle. Zusätzlich an GoatCounter (zählt auch ohne Cookie-Zustimmung). */
  var gemeldet = {};

  function goatEreignis(pfad, titel) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({ path: pfad, title: titel, event: true });
      }
    } catch (e) { /* nie blockieren */ }
  }

  function medienMelden(art, typ, name, el) {
    var schluessel = art + '|' + typ + '|' + name;
    if (gemeldet[schluessel]) return;
    gemeldet[schluessel] = true;
    var buch = el ? buchVon(el) : buchVon(document.body);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: art,
      medien_typ: typ,
      medien_name: name,
      buch: buch,
      quelle: quelle
    });
    goatEreignis(art.replace('_', '-') + '/' + typ + '/' + name,
      (art === 'medien_start' ? 'Start ' : 'Ende ') + name + ' (' + buch + ')');
  }

  function medienName(m) {
    var src = m.currentSrc || m.src || '';
    if (!src) {
      var s = m.querySelector('source[src]');
      if (s) src = s.getAttribute('src');
    }
    var datei = decodeURIComponent(src.split('?')[0].split('/').pop() || 'unbekannt');
    // klarer Titel für GA4 (Liste unten in diesem Skript), sonst Dateiname
    var t = window.SB_MEDIENTITEL && window.SB_MEDIENTITEL[datei];
    if (t) return t[0];
    return datei.replace(/\.[a-z0-9]+$/i, '');
  }

  function medienEreignis(e) {
    var m = e.target;
    if (!m || (m.tagName !== 'VIDEO' && m.tagName !== 'AUDIO')) return;
    var typ = m.tagName === 'VIDEO' ? 'video' : 'hoerprobe';
    medienMelden(e.type === 'play' ? 'medien_start' : 'medien_ende', typ, medienName(m), m);
  }
  // play/ended steigen nicht auf, darum in der Capture-Phase lauschen
  document.addEventListener('play', medienEreignis, true);
  document.addEventListener('ended', medienEreignis, true);

  /* Vimeo-Videos (iframe): Player-API über postMessage, ohne externes Skript */
  var vimeoFrames = Array.prototype.filter.call(document.querySelectorAll('iframe[src]'), function (f) {
    return /player\.vimeo\.com\/video\//.test(f.src);
  });
  if (vimeoFrames.length) {
    var vimeoFrameVon = function (quellFenster) {
      for (var i = 0; i < vimeoFrames.length; i++) {
        if (vimeoFrames[i].contentWindow === quellFenster) return vimeoFrames[i];
      }
      return null;
    };
    var vimeoName = function (f) {
      var id = (f.src.match(/video\/(\d+)/) || [])[1] || 'unbekannt';
      return 'vimeo-' + id;
    };
    var vimeoAnmelden = function (f) {
      ['play', 'ended', 'finish'].forEach(function (ev) {
        try {
          f.contentWindow.postMessage(JSON.stringify({ method: 'addEventListener', value: ev }), 'https://player.vimeo.com');
        } catch (e) { /* ignorieren */ }
      });
    };
    window.addEventListener('message', function (e) {
      if (!/^https:\/\/player\.vimeo\.com$/.test(e.origin)) return;
      var f = vimeoFrameVon(e.source);
      if (!f) return;
      var d = e.data;
      if (typeof d === 'string') { try { d = JSON.parse(d); } catch (err) { return; } }
      if (!d || !d.event) return;
      if (d.event === 'ready') { vimeoAnmelden(f); return; }
      if (d.event === 'play') medienMelden('medien_start', 'video', vimeoName(f), f);
      if (d.event === 'ended' || d.event === 'finish') medienMelden('medien_ende', 'video', vimeoName(f), f);
    });
    // falls der Player schon bereit war, bevor dieses Skript lief
    vimeoFrames.forEach(function (f) {
      vimeoAnmelden(f);
      f.addEventListener('load', function () { vimeoAnmelden(f); });
    });
  }
})();

/* Klare Titel für Hörproben (Medienanzeige im Browser, Handy-Sperrbildschirm) */
(function () {
  var A1 = 'Alexan: Das Geheimnis von Mystiko', Y1 = 'Ayanas Abenteuer im Zauberwald', Y2 = 'Ayanas Abenteuer: Der Schatz der Freundschaft';
  var C1 = 'CoverAlexanneu-400.webp', CY1 = 'Cover_Ayana_NEU-400.webp', CY2 = 'Cover_Ayana2-400.webp';
  var T = {
    'Band1Kapitel1.mp3': ['Alexan1 Kapitel1 Standard', A1, C1],
    'Band1Kapitel2.mp3': ['Alexan1 Kapitel2 Standard', A1, C1],
    'Band1Kapitel2cine.mp4': ['Alexan1 Kapitel2 Hörspiel', A1, C1],
    'Band1Kapitel6.mp4': ['Alexan1 Kapitel6 Hörspiel', A1, C1],
    'Alexan1Vulkan.mp4': ['Alexan1 Vulkan Hörspiel', A1, C1],
    'Ayana1Cine2.mp3': ['Ayana1 Kapitel2 Hörspiel', Y1, CY1],
    'Ayana1Kapitel3Standard.mp3': ['Ayana1 Kapitel3 Standard', Y1, CY1],
    'Ayana1Cine3.mp4': ['Ayana1 Kapitel3 Hörspiel', Y1, CY1],
    'Ayana2Standard2.mp3': ['Ayana2 Kapitel2 Standard', Y2, CY2],
    'Ayana2Cine2.mp3': ['Ayana2 Kapitel2 Hörspiel', Y2, CY2],
    'Ayana2Cine4.mp4': ['Ayana2 Kapitel4 Hörspiel', Y2, CY2]
  };
  window.SB_MEDIENTITEL = T; // auch für die GA4-Meldung (medien_name)
  function name(el) {
    var s = el.currentSrc || el.src || (el.querySelector('source') || {}).src || '';
    return decodeURIComponent(s.split('?')[0].split('/').pop());
  }
  document.querySelectorAll('audio, video').forEach(function (el) {
    var t = T[name(el)];
    if (t && !el.title) el.title = t[0];
  });
  document.addEventListener('play', function (e) {
    var el = e.target, t = T[name(el)];
    if (!t || !('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    var bild = new URL(t[2], location.origin + '/').href;
    navigator.mediaSession.metadata = new MediaMetadata({ title: t[0], artist: 'J. D. Silberschweif', album: t[1], artwork: [{ src: bild, sizes: '400x566', type: 'image/webp' }] });
  }, true);
})();

/* Karte gross anzeigen (Lightbox). Ohne JavaScript öffnet der Link das Bild in einem neuen Fenster. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a.karte-gross') : null;
    if (!a) return;
    e.preventDefault();
    var img = a.querySelector('img');
    var box = document.createElement('div');
    box.className = 'karte-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', img ? img.alt : 'Karte');
    var gross = document.createElement('img');
    gross.src = (img && img.currentSrc) || a.href;
    gross.alt = img ? img.alt : '';
    var zu = document.createElement('button');
    zu.type = 'button';
    zu.className = 'karte-lightbox-zu';
    zu.setAttribute('aria-label', 'Schliessen');
    zu.textContent = '×';
    box.appendChild(gross);
    box.appendChild(zu);
    document.body.appendChild(box);
    document.body.style.overflow = 'hidden';
    zu.focus();
    function schliessen() {
      box.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', taste);
      a.focus();
    }
    function taste(ev) { if (ev.key === 'Escape') schliessen(); }
    box.addEventListener('click', schliessen);
    document.addEventListener('keydown', taste);
  });
})();
