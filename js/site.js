/* BAACINC site behaviour. No libraries and no network calls.
   The project brief never leaves this browser until the visitor sends it
   from their own email app. */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  var DRAFT_KEY = "baacinc.projectBrief.v1";
  var FIELD_IDS = [
    "brief-name",
    "brief-organization",
    "brief-email",
    "brief-phone",
    "brief-service",
    "brief-city",
    "brief-timing",
    "brief-message"
  ];

  function init() {
    initYear();
    var closeNav = initNav();
    initForm();
    initNotes(closeNav);
    initCallbar();
    initCarousels();
    initCallLinks();
    initCurrentNav();
  }

  /* On phones and tablets, the Book a call button dials. On a desktop it opens
     a pre-filled email, since a phone link does nothing useful there. */
  function initCallLinks() {
    var touch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (!touch) return;
    var links = document.querySelectorAll("a[data-call]");
    Array.prototype.forEach.call(links, function (link) {
      link.setAttribute("href", link.getAttribute("data-call"));
    });
  }

  function initCarousels() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var carousels = document.querySelectorAll("[data-carousel]");
    Array.prototype.forEach.call(carousels, function (root) {
      var slides = root.querySelectorAll(".carousel-slide");
      var dots = root.querySelectorAll(".carousel-dot");
      var prev = root.querySelector(".carousel-prev");
      var next = root.querySelector(".carousel-next");
      var pauseBtn = root.querySelector(".carousel-pause");
      var paused = false;
      if (!slides.length) return;
      var index = 0;
      var timer = null;
      var interval = parseInt(root.getAttribute("data-interval") || "5000", 10);
      if (!interval || interval < 1000) interval = 5000;

      function show(nextIndex) {
        index = (nextIndex + slides.length) % slides.length;
        Array.prototype.forEach.call(slides, function (slide, item) {
          slide.classList.toggle("is-active", item === index);
        });
        Array.prototype.forEach.call(dots, function (dot, item) {
          if (item === index) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
      }

      function stop() {
        if (timer) window.clearInterval(timer);
        timer = null;
      }

      function start() {
        stop();
        if (reduce || paused || slides.length < 2) return;
        timer = window.setInterval(function () {
          show(index + 1);
        }, interval);
      }

      show(0);
      if (pauseBtn) {
        if (reduce) pauseBtn.hidden = true;
        pauseBtn.addEventListener("click", function () {
          paused = !paused;
          pauseBtn.setAttribute("aria-pressed", paused ? "true" : "false");
          pauseBtn.textContent = paused ? "Play" : "Pause";
          if (paused) stop();
          else start();
        });
      }
      if (prev) {
        prev.addEventListener("click", function () {
          show(index - 1);
          start();
        });
      }
      if (next) {
        next.addEventListener("click", function () {
          show(index + 1);
          start();
        });
      }
      Array.prototype.forEach.call(dots, function (dot, item) {
        dot.addEventListener("click", function () {
          show(item);
          start();
        });
      });
      root.addEventListener("mouseenter", stop);
      root.addEventListener("mouseleave", start);
      root.addEventListener("focusin", stop);
      root.addEventListener("focusout", function (event) {
        if (!root.contains(event.relatedTarget)) start();
      });
      start();
    });
  }

  function initCallbar() {
    var hero = document.querySelector(".hero");
    if (!hero || !("IntersectionObserver" in window)) {
      document.body.classList.add("show-callbar");
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        document.body.classList.toggle("show-callbar", !entry.isIntersecting);
      });
    }, { threshold: 0 });
    observer.observe(hero);
  }

  function initYear() {
    var el = document.getElementById("copyright-year");
    if (!el) return;
    el.textContent = String(new Date().getFullYear());
  }

  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) return function () {};

    function closeNav() {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }

    function openNav() {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      nav.classList.add("is-open");
      document.body.classList.add("nav-open");
    }

    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeNav();
      else openNav();
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      closeNav();
      toggle.focus();
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (toggle.contains(event.target) || nav.contains(event.target)) return;
      closeNav();
    });

    return closeNav;
  }

  function initNotes(closeNav) {
    var links = document.querySelectorAll(".js-note");
    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function () {
        if (closeNav) closeNav();
        var name = document.getElementById("brief-name");
        if (!name) return;
        window.setTimeout(function () {
          name.focus();
        }, 0);
      });
    });
  }

  function initForm() {
    var form = document.getElementById("brief");
    if (!form) return function () {};

    var attempted = false;
    var status = document.getElementById("form-status");
    var errorBox = document.getElementById("form-errors");
    var fallback = document.getElementById("brief-fallback");
    var briefText = document.getElementById("brief-text");
    var mailtoLink = document.getElementById("mailto-fallback");

    function field(id) {
      return document.getElementById(id);
    }

    function readForm() {
      var data = {};
      FIELD_IDS.forEach(function (id) {
        var el = field(id);
        data[id] = el ? el.value : "";
      });
      return data;
    }

    function saveDraft() {
      try {
        var data = readForm();
        var empty = FIELD_IDS.every(function (id) {
          return !String(data[id] || "").trim();
        });
        if (empty) localStorage.removeItem(DRAFT_KEY);
        else localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
      } catch (err) {
        /* Private browsing can block storage. The form still works. */
      }
    }

    function restoreDraft() {
      try {
        var raw = localStorage.getItem(DRAFT_KEY);
        if (!raw) return false;
        var data = JSON.parse(raw);
        if (!data || typeof data !== "object") return false;
        FIELD_IDS.forEach(function (id) {
          if (typeof data[id] !== "string") return;
          var el = field(id);
          if (el) el.value = data[id];
        });
        return true;
      } catch (err) {
        return false;
      }
    }

    function oneLine(value) {
      return String(value || "").replace(/[\r\n\t]+/g, " ").trim();
    }

    function serviceLabel() {
      var select = field("brief-service");
      if (!select || !select.value || select.selectedIndex < 0) return "Not given";
      return select.options[select.selectedIndex].text.replace(/\s+/g, " ").trim();
    }

    function setFieldError(id, message) {
      var el = field(id);
      var err = field(id + "-error");
      var hint = field(id + "-hint");
      if (!el || !err) return;
      var described = [];
      if (hint) described.push(hint.id);
      if (message) {
        el.setAttribute("aria-invalid", "true");
        err.textContent = message;
        described.push(err.id);
      } else {
        el.removeAttribute("aria-invalid");
        err.textContent = "";
      }
      if (described.length) el.setAttribute("aria-describedby", described.join(" "));
      else el.removeAttribute("aria-describedby");
    }

    function validate() {
      var errors = [];
      function add(id, message) {
        setFieldError(id, message);
        if (message) errors.push({ id: id, message: message });
      }

      var name = oneLine(field("brief-name").value);
      add("brief-name", name ? "" : "Enter your name.");

      var email = oneLine(field("brief-email").value);
      if (!email) add("brief-email", "Enter your email address.");
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        add("brief-email", "Enter an email address like name@example.com.");
      } else add("brief-email", "");

      var phone = oneLine(field("brief-phone").value);
      var digits = phone.replace(/\D/g, "");
      add(
        "brief-phone",
        phone && digits.length < 7
          ? "Enter a phone number with at least 7 digits, or leave it blank."
          : ""
      );

      var message = field("brief-message").value.trim();
      add(
        "brief-message",
        message.length >= 20 ? "" : "Add a short brief, at least a sentence or two."
      );

      return errors;
    }

    function showErrors(errors) {
      errorBox.hidden = false;
      errorBox.replaceChildren();
      var lead = document.createElement("p");
      lead.textContent = "The brief still needs a few details:";
      var list = document.createElement("ul");
      errors.forEach(function (item) {
        var li = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + item.id;
        link.textContent = item.message;
        li.appendChild(link);
        list.appendChild(li);
      });
      errorBox.append(lead, list);
      errorBox.focus();
    }

    function compose() {
      var data = readForm();
      var label = serviceLabel();
      var lines = [
        "Project brief for BAACINC",
        "",
        "Name: " + oneLine(data["brief-name"]),
        "Organization: " + (oneLine(data["brief-organization"]) || "Not given"),
        "Email: " + oneLine(data["brief-email"]),
        "Phone: " + (oneLine(data["brief-phone"]) || "Not given"),
        "Service: " + label,
        "City: " + (oneLine(data["brief-city"]) || "Not given"),
        "Timing: " + (oneLine(data["brief-timing"]) || "Not given"),
        "",
        "Brief:",
        data["brief-message"].trim()
      ];
      var text = lines.join("\r\n");
      var subject = oneLine("BAACINC project brief: " + label);
      var url =
        "mailto:michael.brown@baacinc.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(text);
      return { text: text, url: url };
    }

    function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
      }
      return new Promise(function (resolve, reject) {
        briefText.value = text;
        briefText.focus();
        briefText.select();
        var ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (err) {
          ok = false;
        }
        if (ok) resolve();
        else reject(new Error("copy failed"));
      });
    }

    function openBrief(value) {
      var select = field("brief-service");
      if (select && value) {
        select.value = value;
        saveDraft();
      }
      var contact = document.getElementById("contact");
      if (contact && contact.scrollIntoView) {
        var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        contact.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
      if (window.history && history.replaceState) {
        history.replaceState(null, "", "#contact");
      }
      window.setTimeout(function () {
        if (select) select.focus();
        if (status && select && select.value) {
          status.textContent = serviceLabel() + " is selected in the project brief.";
        }
      }, 0);
    }

    if (restoreDraft() && status) {
      status.textContent = "A draft saved in this browser was restored. BAACINC cannot see it.";
    }

    var serviceParam = "";
    try {
      serviceParam = new URLSearchParams(window.location.search).get("service") || "";
    } catch (err) {
      serviceParam = "";
    }
    if (serviceParam) {
      var preset = field("brief-service");
      if (preset) {
        var hasOption = false;
        Array.prototype.forEach.call(preset.options, function (option) {
          if (option.value === serviceParam) hasOption = true;
        });
        if (hasOption) {
          preset.value = serviceParam;
          saveDraft();
        }
      }
    }

    form.addEventListener("input", function () {
      saveDraft();
      if (!attempted) return;
      var errors = validate();
      if (!errors.length) {
        errorBox.hidden = true;
        errorBox.replaceChildren();
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      attempted = true;
      var errors = validate();
      if (errors.length) {
        fallback.hidden = true;
        showErrors(errors);
        return;
      }
      errorBox.hidden = true;
      errorBox.replaceChildren();
      var packed = compose();
      briefText.value = packed.text;
      mailtoLink.href = packed.url;
      fallback.hidden = false;
      var note =
        "Your email app should open with this brief addressed to michael.brown@baacinc.com. Nothing was sent to BAACINC. If the app did not open, copy the brief below and send it yourself.";
      if (packed.url.length > 1800) {
        note +=
          " This note is long, and some email apps cut off a long link, so copying is the safer path.";
      }
      status.textContent = note;
      try {
        window.location.href = packed.url;
      } catch (err) {
        /* No email app answered. The copy box below is the way out. */
      }
    });

    document.getElementById("copy-brief").addEventListener("click", function () {
      var text = briefText.value;
      copyText(text).then(
        function () {
          status.textContent =
            "The brief is on the clipboard. Paste it into an email to michael.brown@baacinc.com. Nothing was sent to BAACINC.";
        },
        function () {
          status.textContent =
            "The clipboard was blocked. Select the brief in the box and copy it, then email it to michael.brown@baacinc.com.";
          briefText.focus();
          briefText.select();
        }
      );
    });

    document.getElementById("clear-draft").addEventListener("click", function () {
      var hasText = FIELD_IDS.some(function (id) {
        return String(field(id).value || "").trim();
      });
      if (hasText && !window.confirm("Clear the saved draft and empty this form?")) return;
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch (err) {
        /* Ignore storage failures. */
      }
      form.reset();
      attempted = false;
      FIELD_IDS.forEach(function (id) {
        setFieldError(id, "");
      });
      errorBox.hidden = true;
      errorBox.replaceChildren();
      fallback.hidden = true;
      briefText.value = "";
      status.textContent = "The draft in this browser was cleared.";
      field("brief-name").focus();
    });

    return openBrief;
  }

  /* Gentle fade-up as sections scroll into view. Skipped when the reader prefers
     reduced motion or the browser has no IntersectionObserver. */
  function initReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var items = document.querySelectorAll(".section-head, .card, .example-card, .community-card, .path-step, .press-quote, .case-facts");
    if (!items.length) return;
    document.documentElement.classList.add("motion");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    Array.prototype.forEach.call(items, function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return;
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* Mark the nav link for the page you are on. */
  function initCurrentNav() {
    var path = window.location.pathname;
    var links = document.querySelectorAll(".primary-nav a");
    Array.prototype.forEach.call(links, function (a) {
      var href = a.getAttribute("href") || "";
      if (href.indexOf("#") !== -1) return;
      if (href !== "/" && path.indexOf(href) === 0) a.setAttribute("aria-current", "page");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
