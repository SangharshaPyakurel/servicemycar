/**
 * main.js — Service My Car
 * Initializes all interactive UI components.
 */

(function () {
  'use strict';

  function initTestimonialCarousel() {
    if (typeof $.fn.owlCarousel !== 'function') return;

    $('.testimonial-carousel').owlCarousel({
      loop: true,
      margin: 24,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      navText: ['&#8249;', '&#8250;'],
      responsive: {
        0:   { items: 1 },
        768: { items: 2 },
        1024:{ items: 3 },
      },
    });
  }

  function initBrandTabs() {
    const tabs   = document.querySelectorAll('.brand-tab');
    const panels = document.querySelectorAll('.brand-panel');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.brandTab;

        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        panels.forEach((p) => p.classList.remove('active'));

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const panel = document.getElementById(target);
        if (panel) panel.classList.add('active');
      });
    });
  }

  function initFaq() {
    const items = document.querySelectorAll('.faq-item');

    items.forEach((item) => {
      const btn  = item.querySelector('.faq-question');
      const icon = item.querySelector('.faq-question img');

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');

        // Close all
        items.forEach((other) => {
          other.classList.remove('active');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-question img').src = './assets/icons/icon-down.svg';
        });

        // Toggle clicked
        if (!isOpen) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
          icon.src = './assets/icons/icon-arrow.svg';
        }
      });
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ── Bootstrap nav: close on mobile link click ─────── */
  function initNavCollapse() {
    const navLinks   = document.querySelectorAll('#navbarNav .nav-link:not(.dropdown-toggle)');
    const bsCollapse = document.getElementById('navbarNav');

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (bsCollapse && bsCollapse.classList.contains('show')) {
          const collapse = bootstrap.Collapse.getInstance(bsCollapse);
          if (collapse) collapse.hide();
        }
      });
    });
  }

  function initAppForm() {
    const btn = document.querySelector('.app-link-form button');
    if (!btn) return;

    btn.addEventListener('click', () => {
      alert('App link feature coming soon!');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initBrandTabs();
    initFaq();
    initSmoothScroll();
    initNavCollapse();
    initAppForm();
  });

  // Owl depends on jQuery being ready
  window.addEventListener('load', () => {
    initTestimonialCarousel();
  });

})();
