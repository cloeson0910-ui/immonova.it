/* IMMONOVA – modalità app per l'iPhone/Android con il sito installato sulla schermata Home (PWA).
   Aperto come app: la dashboard e la pagina staff portano alle caselle (admin/app.html), identiche all'app
   Android; nelle altre pagine il menu del sito sparisce e in alto c'è solo "‹ Indietro" e "⌂ Home".
   Nel browser normale (PC o telefono) non cambia niente. Per aprire la dashboard classica: dashboard.html?desk=1 */
(function(){
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  if(!standalone) return;
  var path = location.pathname, page = path.split("/").pop() || "index.html";
  var inAdmin = /\/admin\//.test(path);
  var home = (inAdmin ? "" : "admin/") + "app.html";
  if(/[?&]desk=1/.test(location.search)) return;
  if(page === "collaboratore.html" || (inAdmin && page === "dashboard.html")){ location.replace(home); return; }
  if(!inAdmin || page === "app.html" || page === "login.html" || page === "set-password.html") return;
  var css = "header,.header,body>nav,.navbar,.topbar,.top-nav,.admin-nav,#navBtn,.nav-dropdown,.hright,.install-banner{display:none!important}" +
    "body{padding-top:calc(52px + env(safe-area-inset-top))!important}" +
    "#immonova-appbar{position:fixed;left:0;right:0;top:0;z-index:99999;height:calc(52px + env(safe-area-inset-top));padding:env(safe-area-inset-top) 6px 0;display:flex;align-items:center;gap:6px;background:#f6f1e6;border-bottom:1px solid #e3d6b8;font-family:-apple-system,'Helvetica Neue',Arial,sans-serif}" +
    "#immonova-appbar a,#immonova-appbar button{background:none;border:0;color:#a67f34;font-size:26px;line-height:1;padding:8px 10px;text-decoration:none;cursor:pointer}" +
    "#immonova-appbar span{flex:1;color:#2b2416;font-size:17px;font-weight:300;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}";
  function add(){
    if(document.getElementById("immonova-appbar")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var bar = document.createElement("div"); bar.id = "immonova-appbar";
    var title = (document.title || "").split("|")[0].trim() || "IMMONOVA";
    bar.innerHTML = '<button type="button" aria-label="Indietro">‹</button><span></span><a href="' + home + '" aria-label="Home">⌂</a>';
    bar.querySelector("span").textContent = title;
    bar.querySelector("button").onclick = function(){ if(history.length > 1) history.back(); else location.href = home; };
    document.body.appendChild(bar);
  }
  if(document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
