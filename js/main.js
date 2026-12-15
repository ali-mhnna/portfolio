(function () {
  "use strict";
  var DRAFT_AR = false; 
  var KEY = "lang", D = window.I18N, S = window.SITE, root = document.documentElement;

  function $(s) { return document.querySelector(s); }
  function h(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function get(o, path) { return path.split(".").reduce(function (a, k) { return a && a[k]; }, o); }
  function clear(el) { el.textContent = ""; return el; }
  function chips(list) {
    var w = h("div", "chips");
    list.forEach(function (s) { w.append(h("span", "chip", s)); });
    return w;
  }
  function link(url, txt) {
    var a = h("a", "btn o", txt);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    return a;
  }
  function bullets(arr) {
    var ul = h("ul", "pts");
    arr.forEach(function (s) { ul.append(h("li", null, s)); });
    return ul;
  }
  function item(o) {
    var li = h("li");
    li.append(h("h3", null, o.title), h("p", "sub", o.sub), h("p", "meta", o.meta));
    (o.lines || []).forEach(function (s) { li.append(h("p", null, s)); });
    if (o.bullets) li.append(bullets(o.bullets));
    return li;
  }

  function render(lang) {
    var t = D[lang];
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.meta.title;
    $('meta[name="description"]').content = t.meta.desc;
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = get(t, el.dataset.i18n); });

    var b = $("#draft");
    b.hidden = !(lang === "ar" && DRAFT_AR);
    b.textContent = t.draftNote;

    var btn = $("#lang");
    btn.setAttribute("aria-label", t.switchLabel);
    btn.querySelectorAll("span").forEach(function (s) { s.classList.toggle("on", s.dataset.l === lang); });

    var sk = clear($("#skills"));
    S.skills.forEach(function (g) {
      var d = h("div"), dd = h("dd");
      dd.append(chips(g.items));
      d.append(h("dt", null, t.skills[g.id]), dd);
      sk.append(d);
    });

    var pl = clear($("#projects-list"));
    S.projects.forEach(function (p, i) {
      var x = t.projects.items[i], art = h("article", "proj"), l = h("div"), r = h("div");
      l.append(h("h3", null, p.name), h("p", "kind", x.kind));
      r.append(bullets(x.points), chips(p.stack));
      if (p.repo || p.demo) {
        var bt = h("div", "btns");
        if (p.demo) bt.append(link(p.demo, t.projects.demo));
        if (p.repo) bt.append(link(p.repo, t.projects.repo));
        r.append(bt);
      }
      art.append(l, r);
      pl.append(art);
    });

    var tl = clear($("#timeline")), e = t.experience;
    e.jobs.forEach(function (j) { tl.append(item({ title: j.role, sub: j.company, meta: j.meta, bullets: j.points })); });
    tl.append(item({ title: e.edu.degree, sub: e.edu.school, meta: e.edu.period, lines: [e.edu.grade, e.edu.note] }));

    var lg = clear($("#langs"));
    e.langs.forEach(function (s) { lg.append(h("span", "chip", s)); });

    var ul = clear($("#links"));
    S.contact.forEach(function (c) {
      var li = h("li"), el = h(c.href ? "a" : "div");
      if (c.href) { el.href = c.href; if (c.href.indexOf("http") === 0) { el.target = "_blank"; el.rel = "noopener"; } }
      el.append(h("b", null, t.contact.labels[c.id]));
      el.append(h("span", c.id === "location" ? null : "ltr", c.value || t.contact.place));
      li.append(el);
      ul.append(li);
    });
  }

  function setLang(l) {
    render(l);
    try { localStorage.setItem(KEY, l); } catch (err) { /* storage unavailable */ }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (err) { /* ignore */ }
  var start = (saved === "ar" || saved === "en") ? saved : ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en");

  $("#year").textContent = new Date().getFullYear();
  $("#lang").addEventListener("click", function () { setLang(root.lang === "ar" ? "en" : "ar"); });
  render(start);
})();
