(function () {
  var C = window.ERUDITA || {};
  document.documentElement.classList.add("js");

  /* Fill in values from config.js */
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var v = C[el.getAttribute("data-config")];
    if (v) el.textContent = v;
  });
  document.querySelectorAll("[data-when]").forEach(function (el) {
    el.hidden = !C[el.getAttribute("data-when")];
  });
  document.querySelectorAll("[data-unless]").forEach(function (el) {
    el.hidden = !!C[el.getAttribute("data-unless")];
  });
  document.querySelectorAll("a[data-link]").forEach(function (a) {
    var url = C[a.getAttribute("data-link")];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  });
  document.querySelectorAll("a[data-mail]").forEach(function (a) {
    if (C.email) { a.href = "mailto:" + C.email; a.textContent = C.email; }
  });

  /* Mobile menu */
  var burger = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Countdown */
  var cd = document.querySelector("[data-countdown]");
  if (cd && C.eventDate) {
    var target = new Date(C.eventDate).getTime();
    if (!isNaN(target)) {
      cd.hidden = false;
      var parts = {
        d: cd.querySelector("[data-d]"), h: cd.querySelector("[data-h]"),
        m: cd.querySelector("[data-m]"), s: cd.querySelector("[data-s]")
      };
      var pad = function (n) { return String(n).padStart(2, "0"); };
      var tick = function () {
        var left = Math.max(0, target - Date.now());
        parts.d.textContent = Math.floor(left / 864e5);
        parts.h.textContent = pad(Math.floor(left / 36e5) % 24);
        parts.m.textContent = pad(Math.floor(left / 6e4) % 60);
        parts.s.textContent = pad(Math.floor(left / 1e3) % 60);
      };
      tick();
      setInterval(tick, 1000);
    }
  }

  /* Schedule day tabs */
  var tabs = document.querySelectorAll("[data-day-tab]");
  if (tabs.length) {
    var show = function (day) {
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-day-tab") === day;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      document.querySelectorAll("[data-day-panel]").forEach(function (p) {
        p.hidden = p.getAttribute("data-day-panel") !== day;
      });
      if (history.replaceState) history.replaceState(null, "", "#" + day);
    };
    tabs.forEach(function (t) {
      t.addEventListener("click", function () { show(t.getAttribute("data-day-tab")); });
    });
    show(location.hash === "#day2" ? "day2" : "day1");
  }
})();
