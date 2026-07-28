// @ts-nocheck
"use client";

import { useEffect } from "react";

/**
 * Ported vanilla-JS enhancements from the original static site:
 *  - Web3Forms contact submit (spinner + animated status)
 *  - Sticky header + explicit rAF animated smooth scroll for in-page nav
 *  - Scroll-reveal (IntersectionObserver) with a safety fallback
 * Runs once after the (server-rendered) markup mounts.
 */
export default function Interactions() {
  useEffect(() => {
    if (window.__dbtInit) return;
    window.__dbtInit = true;

    // --- Contact form (Web3Forms) ---
    (function () {
      var f = document.querySelector(".contact-form");
      if (!f) return;
      var s = f.querySelector(".form-status");
      var b = f.querySelector('button[type="submit"]');
      var label = b ? b.textContent : "Send request";
      function setStatus(msg, cls) {
        if (!s) return;
        s.textContent = msg;
        s.classList.remove("is-error", "is-success");
        if (cls) s.classList.add(cls);
        s.classList.remove("dbt-pop");
        void s.offsetWidth;
        s.classList.add("dbt-pop");
      }
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var d = new FormData(f);
        if (b) {
          b.disabled = true;
          b.classList.add("is-sending");
          b.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span>Sending…';
        }
        setStatus("Sending your request…", "");
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: d,
        })
          .then(function (r) {
            return r.json();
          })
          .then(function (j) {
            if (j.success) {
              setStatus("Thanks — your request has been sent. We’ll be in touch shortly.", "is-success");
              f.reset();
            } else {
              setStatus(j.message || "Something went wrong. Please call us directly.", "is-error");
            }
          })
          .catch(function () {
            setStatus("Network error. Please call us directly.", "is-error");
          })
          .finally(function () {
            if (b) {
              b.disabled = false;
              b.classList.remove("is-sending");
              b.textContent = label;
            }
          });
      });
    })();

    // --- Sticky header + animated in-page scroll ---
    (function () {
      var header = document.querySelector(".site-header");
      function headerH() {
        return header ? header.offsetHeight : 0;
      }
      function setPad() {
        document.documentElement.style.scrollPaddingTop = headerH() + "px";
      }
      setPad();
      window.addEventListener("resize", setPad);
      function onScroll() {
        if (header) header.classList.toggle("is-stuck", window.pageYOffset > 8);
      }
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      function ease(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }
      function animate(y, dur) {
        var s = window.pageYOffset,
          dst = y - s,
          t0 = null;
        if (Math.abs(dst) < 2) return;
        function step(ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          window.scrollTo({ top: s + dst * ease(p), left: 0, behavior: "auto" });
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
      function targetY(el, id) {
        return id === "#top"
          ? 0
          : Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - headerH() - 8);
      }
      document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener("click", function (e) {
          var id = a.getAttribute("href");
          if (!id || id.length < 2) return;
          var el = id === "#top" ? document.body : document.querySelector(id);
          if (!el) return;
          e.preventDefault();
          var d = a.closest("details.mobile-nav");
          if (d) d.removeAttribute("open");
          var y = targetY(el, id);
          animate(y, 700);
          if (history.replaceState) history.replaceState(null, "", id);
        });
      });
    })();

    // --- Scroll reveal ---
    (function () {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)
      )
        return;
      var sel =
        ".section-kicker,.brands h2,.consultation h2,.brand-group,.brand-card,.contact-form,.contact-links,.hero-copy,.eyebrow";
      var els = [].slice.call(document.querySelectorAll(sel));
      if (!els.length) return;
      els.forEach(function (el) {
        el.classList.add("dbt-reveal");
      });
      var fired = false;
      var io = new IntersectionObserver(
        function (entries) {
          fired = true;
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      els.forEach(function (el) {
        io.observe(el);
      });
      setTimeout(function () {
        if (!fired) {
          els.forEach(function (el) {
            el.classList.add("is-in");
          });
        }
      }, 3000);
    })();
  }, []);

  return null;
}
