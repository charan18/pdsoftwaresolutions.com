/* PD Software Solutions — small progressive enhancements.
   The site works without this file: every page is readable and every link works. */
(function () {
  'use strict';

  var doc = document;

  /* Current year in the footer. */
  var year = String(new Date().getFullYear());
  Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (el) {
    el.textContent = year;
  });

  /* Thin shadow under the header once the page has moved. */
  var header = doc.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset) > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Quiet fade-up for blocks that start below the fold.
     Skipped when the visitor prefers reduced motion, and never hides content
     if scripts or IntersectionObserver are unavailable. */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealItems = doc.querySelectorAll('[data-reveal]');
  if (revealItems.length && !reduceMotion && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

    Array.prototype.forEach.call(revealItems, function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        return; /* Already on screen: leave it alone. */
      }
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
  }

  /* Copy the email address on the contact page. The button stays hidden
     unless the browser offers a clipboard it can write to. */
  var copyBtn = doc.querySelector('[data-copy]');
  if (copyBtn && navigator.clipboard && window.isSecureContext) {
    var status = doc.querySelector('[data-copy-status]');
    var original = copyBtn.textContent;
    var timer;
    copyBtn.hidden = false;
    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(copyBtn.getAttribute('data-copy')).then(function () {
        window.clearTimeout(timer);
        copyBtn.textContent = 'Copied';
        if (status) {
          status.textContent = 'Email address copied to clipboard.';
        }
        timer = window.setTimeout(function () {
          copyBtn.textContent = original;
          if (status) {
            status.textContent = '';
          }
        }, 2500);
      }).catch(function () {
        if (status) {
          status.textContent = 'Could not copy. Select the address and copy it by hand.';
        }
      });
    });
  }
})();
