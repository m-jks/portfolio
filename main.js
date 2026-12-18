// Affichage de la liste des apps (données dans apps.js) et bouton de thème.
(function () {
  "use strict";

  var ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function host(url) {
    try { return new URL(url).host; } catch (e) { return url; }
  }

  function tile(app) {
    if (app.logo) {
      var img = el("img", "tile");
      img.src = app.logo;
      img.alt = "";
      img.width = 48;
      img.height = 48;
      return img;
    }
    // Pas encore de logo : tuile ambre provisoire avec l'initiale
    var ph = el("span", "tile tile--placeholder", app.nom.charAt(0));
    ph.setAttribute("aria-hidden", "true");
    return ph;
  }

  // Version lue sur GET <adresse>/api/health ({ ok, version, commit }, socle commun).
  // L'app doit autoriser https://mjks.me (en-tête CORS) ; sinon, ou si elle ne répond pas
  // dans les 5 secondes, la carte s'affiche simplement sans version.
  function loadVersion(adresse, node) {
    if (!window.fetch) return;
    var controller = window.AbortController ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 5000) : null;
    fetch(adresse.replace(/\/$/, "") + "/api/health", {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      signal: controller ? controller.signal : undefined,
    })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data || typeof data.version !== "string" || !data.version) return;
        node.textContent = "v" + data.version.replace(/^v/, "");
        node.title = data.commit ? "Version " + data.version + " · " + data.commit : "Version " + data.version;
        node.hidden = false;
      })
      .catch(function () {})
      .then(function () { if (timer) clearTimeout(timer); });
  }

  function card(app) {
    var online = app.statut === "en-ligne" && app.adresse;
    var li = el("li");
    var article = el("article", "card " + (online ? "card--link" : "card--soon"));

    var head = el("div", "card__head");
    head.appendChild(tile(app));
    var titles = el("div");
    var name = el("h3", "card__name");
    if (online) {
      var a = el("a", null, app.nom);
      a.href = app.adresse;
      name.appendChild(a);
    } else {
      name.textContent = app.nom;
    }
    var line = el("div", "card__title");
    line.appendChild(name);
    if (online) {
      // Emplacement de la version, rempli par loadVersion() si l'app répond
      var version = el("span", "card__version");
      version.hidden = true;
      line.appendChild(version);
      loadVersion(app.adresse, version);
    }
    titles.appendChild(line);
    titles.appendChild(el("p", "card__domain", app.domaine));
    head.appendChild(titles);
    article.appendChild(head);

    article.appendChild(el("p", "card__desc", app.description));

    var foot = el("div", "card__foot");
    var status = el("span", "status " + (online ? "status--online" : "status--soon"));
    status.innerHTML = icon(online ? "check" : "clock");
    status.appendChild(document.createTextNode(online ? "En ligne" : "En préparation"));
    foot.appendChild(status);

    if (online) {
      var open = el("span", "card__open");
      open.setAttribute("aria-hidden", "true");
      open.appendChild(el("span", "host", host(app.adresse)));
      open.insertAdjacentHTML("beforeend", icon("arrow"));
      foot.appendChild(open);
    } else {
      foot.appendChild(el("span", "card__later", "Bientôt en ligne"));
    }
    article.appendChild(foot);
    li.appendChild(article);
    return li;
  }

  function render() {
    var apps = Array.isArray(window.APPS) ? window.APPS : [];
    var online = apps.filter(function (a) { return a.statut === "en-ligne" && a.adresse; });
    var soon = apps.filter(function (a) { return online.indexOf(a) === -1; });

    var listOnline = document.getElementById("liste-en-ligne");
    listOnline.textContent = "";
    if (online.length) {
      online.forEach(function (a) { listOnline.appendChild(card(a)); });
      document.getElementById("compte-en-ligne").textContent = String(online.length);
    } else {
      var empty = el("li");
      empty.appendChild(el("p", "empty", "Aucune app en ligne pour l'instant. Ajoute-la dans apps.js avec le statut « en-ligne »."));
      listOnline.appendChild(empty);
    }

    var section = document.getElementById("section-preparation");
    var listSoon = document.getElementById("liste-preparation");
    listSoon.textContent = "";
    soon.forEach(function (a) { listSoon.appendChild(card(a)); });
    document.getElementById("compte-preparation").textContent = soon.length ? String(soon.length) : "";
    section.hidden = soon.length === 0;
  }

  // ---------- Thème ----------
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  var label = document.getElementById("theme-label");
  var iconNode = document.getElementById("theme-icon");
  var meta = document.querySelector('meta[name="theme-color"]');

  function paintThemeButton() {
    var light = root.getAttribute("data-theme") === "light";
    var next = light ? "Thème sombre" : "Thème clair";
    iconNode.innerHTML = light ? ICONS.moon : ICONS.sun;
    label.textContent = next;
    btn.setAttribute("aria-label", "Passer au " + next.toLowerCase());
    btn.title = next;
    meta.setAttribute("content", light ? "#f7f7f5" : "#14161a");
  }

  btn.addEventListener("click", function () {
    var theme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("mjks-theme", theme); } catch (e) {}
    paintThemeButton();
  });

  paintThemeButton();
  render();
})();
