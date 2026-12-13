/* Culture Blog: click-to-open dictionary */
(function () {
  var tip = document.createElement("div");
  tip.className = "dictTip";
  tip.setAttribute("role", "tooltip");
  tip.hidden = true;
  document.body.appendChild(tip);
  var current = null;

  function close() {
    tip.hidden = true;
    if (current) current.setAttribute("aria-expanded", "false");
    current = null;
  }
  function open(btn) {
    var def = btn.getAttribute("data-def") || "";
    var i = def.indexOf(" — ");
    tip.innerHTML = "";
    var h = document.createElement("strong");
    h.textContent = btn.textContent;
    var p = document.createElement("span");
    p.textContent = i > -1 ? def.slice(i + 3) : def;
    var ko = document.createElement("em");
    ko.textContent = i > -1 ? def.slice(0, i) : "";
    tip.appendChild(h);
    if (ko.textContent) tip.appendChild(ko);
    tip.appendChild(p);
    tip.hidden = false;
    var r = btn.getBoundingClientRect();
    var w = tip.offsetWidth;
    var left = Math.min(Math.max(8, r.left + window.scrollX), window.scrollX + document.documentElement.clientWidth - w - 8);
    tip.style.left = left + "px";
    tip.style.top = r.bottom + window.scrollY + 8 + "px";
    btn.setAttribute("aria-expanded", "true");
    current = btn;
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("button.dictWord");
    if (btn) {
      var same = btn === current;
      close();
      if (!same) open(btn);
    } else if (!tip.contains(e.target)) {
      close();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
  window.addEventListener("resize", close);
})();
