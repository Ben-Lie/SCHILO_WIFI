/* =====================================================================
   SCHILO WIFI ZONE — rendu commun et micro-interactions
   Ne pas modifier : le contenu se règle dans config.js
   (JavaScript ES5 pour rester compatible avec les vieux téléphones)
   ===================================================================== */
(function () {
  var C = window.CONFIG || {};

  function byId(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function hide(id) { var e = byId(id); if (e) e.className += " hidden"; }
  function hasClass(el, c) { return (" " + el.className + " ").indexOf(" " + c + " ") > -1; }
  function addClass(el, c) { if (!hasClass(el, c)) el.className = (el.className + " " + c).replace(/^\s+/, ""); }
  function delClass(el, c) { el.className = (" " + el.className + " ").replace(" " + c + " ", " ").replace(/^\s+|\s+$/g, ""); }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  var ICON = {
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/></svg>',
    wa: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    clock: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/><path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>'
  };

  /* ---------------- Contenu issu de config.js ---------------- */
  function brand(suffix) {
    var name = C.nom || "WiFi Zone";
    if (byId("brand-name")) byId("brand-name").innerHTML = esc(name);
    if (byId("brand-tag")) { if (C.slogan) byId("brand-tag").innerHTML = esc(C.slogan); else hide("brand-tag"); }
    var fn = document.querySelectorAll ? document.querySelectorAll(".js-name") : [];
    for (var i = 0; i < fn.length; i++) fn[i].innerHTML = esc(name);
    if (byId("foot-year")) byId("foot-year").innerHTML = new Date().getFullYear();
    document.title = name + (suffix ? " · " + suffix : "");
  }

  function notices() {
    if (!byId("notices")) return;
    var l = C.annonces || [];
    if (!l.length) return hide("notices");
    var h = "";
    for (var i = 0; i < l.length; i++) h += "<li>" + l[i] + "</li>";
    byId("notices-list").innerHTML = h;
  }

  function plans() {
    if (!byId("plans")) return;
    var l = C.tarifs || [];
    if (!l.length) return hide("plans-card");
    var cur = esc(C.devise || "FCFA"), h = "";
    var hot = { forfait: "72 H" };
    for (var i = 0; i < l.length; i++) {
      var isHot = l[i].forfait === hot.forfait;
      h += '<tr class="' + (isHot ? "rtd" : "") + '" style="animation-delay:' + (0.25 + i * 0.06).toFixed(2) + 's"><td class="f">' + esc(l[i].forfait) +
           (isHot ? '<span class="badge">Populaire</span>' : "") +
           '</td><td class="v">' + esc(l[i].validite) + '</td><td class="p">' + esc(l[i].prix) + " " + cur + "</td></tr>";
    }
    byId("plans").innerHTML = h;
  }

  function info() {
    if (!byId("info-list")) return;
    var r = [];
    function row(ic, lbl, val) { r.push('<li><span class="ic">' + ic + '</span><div><span class="lbl">' + lbl + "</span>" + val + "</div></li>"); }
    if (C.pointVente) row(ICON.pin, "Où acheter un ticket", esc(C.pointVente));
    var tels = C.telephones || (C.telephone ? [C.telephone] : []);
    if (tels.length) {
      var t = [];
      for (var k = 0; k < tels.length; k++)
        t.push('<a href="tel:' + String(tels[k]).replace(/[^\d+]/g, "") + '">' + esc(tels[k]) + "</a>");
      row(ICON.phone, tels.length > 1 ? "Téléphones" : "Téléphone", t.join("<br>"));
    }
    if (C.whatsapp) row(ICON.wa, "WhatsApp", esc(C.whatsapp));
    if (C.horaires) row(ICON.clock, "Horaires", esc(C.horaires));
    if (!r.length) return hide("info-card");
    byId("info-list").innerHTML = r.join("");
  }

  /* ---------------- Micro-interactions ---------------- */

  // Onde au toucher sur les boutons
  function ripple() {
    function go(e) {
      var b = e.target;
      while (b && b !== document && !(b.className && hasClass(b, "btn"))) b = b.parentNode;
      if (!b || b === document || b.disabled) return;
      var r = b.getBoundingClientRect();
      var pt = e.touches && e.touches[0] ? e.touches[0] : e;
      var size = Math.max(r.width, r.height) * 2;
      var s = document.createElement("span");
      s.className = "ripple";
      s.style.width = s.style.height = size + "px";
      s.style.left = (pt.clientX - r.left - size / 2) + "px";
      s.style.top = (pt.clientY - r.top - size / 2) + "px";
      b.appendChild(s);
      setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 650);
    }
    var touched = false;
    document.addEventListener("touchstart", function (e) { touched = true; go(e); }, false);
    document.addEventListener("mousedown", function (e) { if (!touched) go(e); }, false);
  }

  // Icône du champ qui s'active au focus / à la saisie
  function fields() {
    var ins = document.getElementsByTagName("input");
    for (var i = 0; i < ins.length; i++) {
      (function (inp) {
        var f = inp.parentNode;
        if (!f || !hasClass(f, "field")) return;
        function upd() { if (inp.value) addClass(f, "filled"); else delClass(f, "filled"); }
        inp.addEventListener("focus", function () { addClass(f, "focus"); }, false);
        inp.addEventListener("blur", function () { delClass(f, "focus"); upd(); }, false);
        inp.addEventListener("input", upd, false);
        upd();
      })(ins[i]);
    }
  }

  /* ---------------- Durées et volumes MikroTik ---------------- */

  // "1w2d3h4m5s" -> secondes
  function parseDur(str) {
    var re = /(\d+)\s*([wdhms])/g, m, t = 0, u = { w: 604800, d: 86400, h: 3600, m: 60, s: 1 }, found = false;
    str = String(str || "");
    while ((m = re.exec(str))) { t += parseInt(m[1], 10) * u[m[2]]; found = true; }
    return found ? t : -1;
  }

  // secondes -> "2 j 3 h 04 min" (lisible)
  function humanDur(s) {
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    if (d) return d + " j " + h + " h " + pad(m) + " min";
    if (h) return h + " h " + pad(m) + " min " + pad(sec) + " s";
    if (m) return m + " min " + pad(sec) + " s";
    return sec + " s";
  }

  // "86.7 MiB" -> "86,7 Mo" avec compteur animé
  function frBytes(el) {
    var raw = el.getAttribute("data-bytes") || el.innerHTML;
    var m = String(raw).match(/^\s*([\d.]+)\s*([KMGT]?i?B)\s*$/);
    if (!m) return;
    var units = { B: "o", KiB: "Ko", MiB: "Mo", GiB: "Go", TiB: "To" };
    var val = parseFloat(m[1]), unit = units[m[2]] || m[2], dec = m[1].indexOf(".") > -1 ? 1 : 0;
    var t0 = null, dur = 900;
    function frame(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.innerHTML = (val * e).toFixed(dec).replace(".", ",") + " " + unit;
      if (k < 1) raf(frame);
    }
    raf(frame);
  }
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(function () { f(+new Date()); }, 16); };

  // Compte à rebours en direct
  function countdown(boxId) {
    var box = byId(boxId);
    if (!box) return;
    var left = parseDur(box.getAttribute("data-left"));
    if (left < 0) return; // format inconnu : on laisse le texte brut du routeur
    var segs = byId("segs"), raw = byId("timer-raw");
    var showDays = left >= 86400;
    var parts = showDays ? [["d", "jours"], ["h", "heures"], ["m", "min"]] : [["h", "heures"], ["m", "min"], ["s", "sec"]];
    var h = "";
    for (var i = 0; i < parts.length; i++) h += '<div class="seg"><b id="seg-' + parts[i][0] + '">--</b><span>' + parts[i][1] + "</span></div>";
    segs.innerHTML = h;
    if (raw) raw.className += " hidden";
    segs.className = "segs";
    var last = {};
    function put(k, v) {
      var el = byId("seg-" + k);
      if (!el) return;
      v = pad(v);
      if (last[k] !== v) {
        el.innerHTML = v;
        el.className = "";
        void el.offsetWidth; // relance l'animation
        if (last[k] !== undefined) el.className = "tick";
        last[k] = v;
      }
    }
    var end = +new Date() + left * 1000;
    function step() {
      var s = Math.max(0, Math.round((end - new Date()) / 1000));
      put("d", Math.floor(s / 86400));
      put("h", showDays ? Math.floor(s % 86400 / 3600) : Math.floor(s / 3600));
      put("m", Math.floor(s % 3600 / 60));
      put("s", s % 60);
      if (s <= 0) {
        addClass(box, "done");
        clearInterval(iv);
        setTimeout(function () { location.reload(); }, 3000);
      }
    }
    var iv = setInterval(step, 1000);
    step();
  }

  // Durée de connexion qui avance en direct
  function uptime(id) {
    var el = byId(id);
    if (!el) return;
    var s = parseDur(el.innerHTML);
    if (s < 0) return;
    var start = +new Date() - s * 1000;
    function step() { el.innerHTML = humanDur(Math.floor((new Date() - start) / 1000)); }
    step();
    if (el.getAttribute("data-live") === "1") setInterval(step, 1000);
  }

  // Durées statiques -> format lisible
  function prettyDur(el) {
    var s = parseDur(el.innerHTML);
    if (s >= 0) el.innerHTML = humanDur(s);
  }

  /* ---------------- API publique ---------------- */
  window.VB = {
    page: function (suffix) {
      brand(suffix); notices(); plans(); info();
      ripple(); fields();
      var b = document.querySelectorAll ? document.querySelectorAll("[data-bytes]") : [];
      for (var i = 0; i < b.length; i++) frBytes(b[i]);
      var d = document.querySelectorAll ? document.querySelectorAll("[data-dur]") : [];
      for (var j = 0; j < d.length; j++) prettyDur(d[j]);
    },
    countdown: countdown,
    uptime: uptime,
    addClass: addClass,
    delClass: delClass
  };
})();
