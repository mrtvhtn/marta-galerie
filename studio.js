var DATA = JSON.parse(document.getElementById("gallery-store").textContent);
var L = "en", MODE = "WHITE", DIDX = 0, SENT = false, STUDIO = false, LIT = false, EMERGE = false, HOLD = null;
var UI = {
  en: { enter: "Enter the Dark Gallery", next: "Click to continue", inq: "Private Inquiry", nm: "Your Name", em: "Your Email", ms: "Message...", sn: "Send", ok: "Your message has been sent.", bk: "Return to White Hall" },
  fr: { enter: "Entrer dans la salle noire", next: "Cliquer pour continuer", inq: "Demande d’information", nm: "Votre nom", em: "Votre e-mail", ms: "Votre message...", sn: "Envoyer", ok: "Votre message a été envoyé.", bk: "Retour à la salle blanche" }
};

function E(t, c, h, s) {
  var e = document.createElement(t);
  if (c) e.className = c;
  if (h !== undefined) e.textContent = h;
  if (s) e.style.cssText = s;
  return e;
}

function enterDark(i) {
  MODE = "DARK"; DIDX = i || 0; SENT = false; LIT = false; EMERGE = false;
  render();
  setTimeout(function() { var b = document.getElementById("beam"); if (b) b.classList.add("lit"); LIT = true; }, 150);
  setTimeout(function() { var f = document.getElementById("sqf"); if (f) f.classList.add("emerge"); var c = document.getElementById("dcap"); if (c) c.classList.add("show"); EMERGE = true; }, 850);
}

function openStudio() {
  var c = prompt("Curator key:");
  if (c && c.trim() === (DATA.pin || "MARTA-8842-ART")) { STUDIO = true; render(); }
}

function addFiles(fs) {
  Array.prototype.forEach.call(fs, function(f) {
    var r = new FileReader();
    r.onload = function(ev) {
      var im = new Image();
      im.onload = function() {
        var m = 1100, w = im.width, h = im.height;
        if (w > m || h > m) {
          if (w > h) { h = Math.round(h * m / w); w = m; }
          else { w = Math.round(w * m / h); h = m; }
        }
        var cv = document.createElement("canvas"); cv.width = w; cv.height = h;
        cv.getContext("2d").drawImage(im, 0, 0, w, h);
        DATA.darkWorks.push({ img: cv.toDataURL("image/jpeg", 0.86), title: f.name.replace(/\.[^.]+$/, ""), year: "2026", medium: "Oil on canvas" });
        render();
      };
      im.src = ev.target.result;
    };
    r.readAsDataURL(f);
  });
}

function exportHtml() {
  document.getElementById("gallery-store").textContent = JSON.stringify(DATA);
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["<!DOCTYPE html>\n" + document.documentElement.outerHTML], { type: "text/html;charset=utf-8" }));
  a.download = "index.html";
  a.click();
}

function render() {
  document.body.className = (MODE === "WHITE") ? "white" : "black";
  var app = document.getElementById("app"), u = UI[L];
  app.textContent = "";
  var sh = E("div", "shell");
  if (MODE === "DARK") { var bm = E("div", "beam" + (LIT ? " lit" : "")); bm.id = "beam"; sh.appendChild(bm); }

  var top = E("div", "top"), br = E("div", "brand", DATA.name);
  br.onclick = function() { MODE = "WHITE"; DIDX = 0; SENT = false; render(); };
  br.onmousedown = br.ontouchstart = function() { HOLD = setTimeout(openStudio, 8000); };
  br.onmouseup = br.onmouseleave = br.ontouchend = function() { clearTimeout(HOLD); };
  top.appendChild(br);

  var nr = E("div", "nav-r");
  var bW = E("button", "tbtn" + (MODE === "WHITE" ? " act" : ""), "I"); bW.onclick = function() { MODE = "WHITE"; render(); };
  var bD = E("button", "tbtn" + (MODE === "DARK" ? " act" : ""), "II"); bD.onclick = function() { enterDark(0); };
  nr.appendChild(bW); nr.appendChild(bD);
  ["en", "fr"].forEach(function(cd) { var lb = E("button", "tbtn" + (L === cd ? " act" : ""), cd.toUpperCase()); lb.onclick = function() { L = cd; render(); }; nr.appendChild(lb); });
  top.appendChild(nr); sh.appendChild(top);

  var st = E("div", "stage");
  if (MODE === "WHITE") {
    var rb = E("div", "rose-box"), im = document.createElement("img"); im.src = DATA.rose; im.alt = DATA.name;
    rb.appendChild(im); rb.appendChild(E("div", "hint", u.enter)); rb.onclick = function() { enterDark(0); }; st.appendChild(rb);
  } else {
    var tot = DATA.darkWorks.length;
    if (DIDX < tot) {
      var w = DATA.darkWorks[DIDX], dw = E("div", "dark-wrap"), sq = E("div", "sq" + (EMERGE ? " emerge" : "")); sq.id = "sqf";
      var im2 = document.createElement("img"); im2.src = w.img; im2.alt = w.title; sq.appendChild(im2); dw.appendChild(sq);
      var cp = E("div", "dcap" + (EMERGE ? " show" : "")); cp.id = "dcap";
      cp.appendChild(E("div", "", w.title + ", " + w.year)); cp.appendChild(E("div", "dsub", w.medium)); cp.appendChild(E("div", "hint", u.next));
      dw.appendChild(cp);
      dw.onclick = function() { if (DIDX + 1 < tot) enterDark(DIDX + 1); else { DIDX = total; render(); } };
      st.appendChild(dw);
    } else {
      var fb = E("div", "fbox"); fb.appendChild(E("h1", "ftitle", u.inq));
      if (SENT) { fb.appendChild(E("div", "", u.ok, "text-align:center;font-family:Georgia,serif;margin-bottom:20px")); }
      else {
        var fm = E("form");
        var i1 = document.createElement("input"); i1.placeholder = u.nm; i1.required = true;
        var i2 = document.createElement("input"); i2.type = "email"; i2.placeholder = u.em; i2.required = true;
        var i3 = document.createElement("textarea"); i3.rows = 4; i3.placeholder = u.ms; i3.required = true;
        var sb = E("button", "btn", u.sn); sb.type = "submit";
        fm.onsubmit = function(e) { e.preventDefault(); SENT = true; render(); };
        fm.appendChild(i1); fm.appendChild(i2); fm.appendChild(i3); fm.appendChild(sb); fb.appendChild(fm);
      }
      var bk = E("div", "hint", u.bk, "cursor:pointer;margin-top:26px");
      bk.onclick = function() { MODE = "WHITE"; DIDX = 0; SENT = false; render(); };
      fb.appendChild(bk); st.appendChild(fb);
    }
  }
  sh.appendChild(st);

  var ft = E("div", "foot");
  ft.appendChild(E("span", "", MODE === "DARK" && DIDX < DATA.darkWorks.length ? (DIDX + 1) + " / " + DATA.darkWorks.length : ""));
  ft.appendChild(E("span", "", DATA.name));
  sh.appendChild(ft); app.appendChild(sh);

  if (STUDIO) {
    var md = E("div", "studio"), inn = E("div", "st-in"), hd = E("div", "st-hd");
    hd.appendChild(E("div", "", "КОНСТРУКТОР ГАЛЕРЕИ • ЗАЛ II (ЧЁРНЫЙ ЗАЛ)", "letter-spacing:.15em;font-size:13px"));
    var cl = E("button", "st-btn sec", "✕ Закрыть"); cl.onclick = function() { STUDIO = false; render(); };
    hd.appendChild(cl); inn.appendChild(hd);

    var bar = E("div", "", "", "display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:20px");
    var lbl = E("label", "flbl", "+ Добавить квадратные картины");
    var fin = document.createElement("input"); fin.type = "file"; fin.accept = "image/*"; fin.multiple = true; fin.style.display = "none";
    fin.onchange = function(e) { addFiles(e.target.files); };
    lbl.appendChild(fin); bar.appendChild(lbl);
    var exp = E("button", "st-btn", "⬇ Скачать готовый index.html"); exp.onclick = exportHtml; bar.appendChild(exp);
    inn.appendChild(bar);

    var gr = E("div", "st-grid");
    DATA.darkWorks.forEach(function(item, idx) {
      var cd = E("div", "st-card"), im = document.createElement("img"); im.src = item.img; cd.appendChild(im);
      var tI = document.createElement("input"); tI.className = "st-inp"; tI.value = item.title; tI.oninput = function() { item.title = tI.value; };
      var mI = document.createElement("input"); mI.className = "st-inp"; mI.value = item.medium; mI.oninput = function() { item.medium = mI.value; };
      cd.appendChild(tI); cd.appendChild(mI);

      var rw = E("div", "", "", "display:flex;gap:6px"), up = E("button", "st-btn sec", "↑"); up.disabled = idx === 0;
      up.onclick = function() { var t = DATA.darkWorks[idx - 1]; DATA.darkWorks[idx - 1] = item; DATA.darkWorks[idx] = t; render(); };
      var dl = E("button", "st-btn sec", "Удалить"); dl.style.flex = "1";
      dl.onclick = function() { DATA.darkWorks.splice(idx, 1); render(); };
      rw.appendChild(up); rw.appendChild(dl); cd.appendChild(rw); gr.appendChild(cd);
    });
    inn.appendChild(gr); md.appendChild(inn); app.appendChild(md);
  }
}
render();
