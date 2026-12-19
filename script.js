/* Daruma Resorts and Convention — Interactive Controls (No Dependencies) */
(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* Footer copyright year */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    if (header) header.classList.toggle('is-drawer-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    var drawerLinks = mobileDrawer.querySelectorAll('[data-drawer-link]');
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    var desktopMq = window.matchMedia('(min-width: 1024px)');
    var handleDesktopChange = function (e) {
      if (e.matches && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    };
    if (desktopMq.addEventListener) {
      desktopMq.addEventListener('change', handleDesktopChange);
    } else if (desktopMq.addListener) {
      desktopMq.addListener(handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------------
     2. Hero Light Switcher (Golden Hour <-> Lantern Sunset)
     ------------------------------------------------------------------------ */
  var heroBtns = document.querySelectorAll('[data-hero-btn]');
  var heroImgs = document.querySelectorAll('[data-hero-frame]');

  heroBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-hero-btn');
      heroBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      heroImgs.forEach(function (img) {
        img.classList.toggle('is-active', img.getAttribute('data-hero-frame') === target);
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. Daytime / Evening Mood Switcher (#spaces)
     ------------------------------------------------------------------------ */
  var spacesSection = document.getElementById('spaces');
  var moodBtns = document.querySelectorAll('[data-mood-btn]');

  moodBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mood = btn.getAttribute('data-mood-btn');
      if (spacesSection) {
        spacesSection.setAttribute('data-mood', mood);
      }
      moodBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. Property Photo Lightbox & Full 20-View Gallery
     ------------------------------------------------------------------------ */
  var PROPERTY_ARCHIVE = [
    { src: './assets/images/hero-promenade-golden.jpg', caption: 'Golden-hour sunlight across the central tree-lined promenade.' },
    { src: './assets/images/hero-promenade-sunset.jpg', caption: 'Lantern sunset down the central resort walkway.' },
    { src: './assets/images/gate-entrance.jpg', caption: 'Main entrance on Somangurthy Road — Daruma Resorts and Convention.' },
    { src: './assets/images/pool-pergola-day.jpg', caption: 'Swimming pool, shallow entry rail, pool house, and five loungers by day.' },
    { src: './assets/images/pool-pergola-night.jpg', caption: 'Mosaic swimming pool and illuminated pergola deck at dusk.' },
    { src: './assets/images/sky-pavilions-day.jpg', caption: 'Elevated steel-staircase sky gazebos beside the lawn walkway by day.' },
    { src: './assets/images/sky-pavilions-night.jpg', caption: 'Elevated sky gazebos illuminated against the evening sky.' },
    { src: './assets/images/pavilion-lanterns-day.jpg?v=2', caption: 'Covered upper gazebo seating bay in crisp morning light.' },
    { src: './assets/images/pavilion-lanterns-night.jpg', caption: 'Upper gazebo seating bay with warm roofline lighting and patterned pendant lamps.' },
    { src: './assets/images/lawn-picnic-day.jpg', caption: 'Main lawn pathway and timber picnic tables in morning light.' },
    { src: './assets/images/lawn-picnic-night.jpg?v=2', caption: 'Bollard-lit garden path leading past picnic tables toward the illuminated pool.' },
    { src: './assets/images/courtyard-swing-day.jpg', caption: 'Garden swing courtyard with wooden benches and palms by day.' },
    { src: './assets/images/courtyard-swing-night.jpg?v=2', caption: 'Garden swing courtyard illuminated by hanging lanterns and tree uplights.' },
    { src: './assets/images/veranda-walk-dusk.jpg', caption: 'Central evening walkway bordered by veranda dining and palms.' },
    { src: './assets/images/tree-walk-day.jpg', caption: 'Morning canopy along the central promenade beside the guest wing.' },
    { src: './assets/images/tree-walk-dusk.jpg?v=2', caption: 'Tree-shaded promenade with illuminated lanterns at blue hour.' },
    { src: './assets/images/guest-wing-day.jpg', caption: 'Elevated daytime view over the white-roofed guest and convention wing.' },
    { src: './assets/images/guest-wing-night.jpg', caption: 'Guest wing and landscaped garden beds in evening lighting.' },
    { src: './assets/images/veranda-doors-night.jpg', caption: 'Covered veranda rooms with timber entry doors, potted palms, and sconces.' },
    { src: './assets/images/gazebo-wing-dusk.jpg', caption: 'Twilight view across the sky pavilions and lit perimeter wing.' }
  ];

  var DUAL_MAP = {
    pool: { day: './assets/images/pool-pergola-day.jpg', night: './assets/images/pool-pergola-night.jpg' },
    pavilions: { day: './assets/images/sky-pavilions-day.jpg', night: './assets/images/sky-pavilions-night.jpg' },
    lanterns: { day: './assets/images/pavilion-lanterns-day.jpg?v=2', night: './assets/images/pavilion-lanterns-night.jpg' },
    picnic: { day: './assets/images/lawn-picnic-day.jpg', night: './assets/images/lawn-picnic-night.jpg?v=2' },
    courtyard: { day: './assets/images/courtyard-swing-day.jpg', night: './assets/images/courtyard-swing-night.jpg?v=2' }
  };

  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCaption = document.getElementById('lightbox-caption');
  var lbCounter = document.getElementById('lightbox-counter');
  var lbClose = document.getElementById('lightbox-close');
  var lbPrev = document.getElementById('lightbox-prev');
  var lbNext = document.getElementById('lightbox-next');
  var currentIndex = 0;
  var lastFocusedBeforeLightbox = null;
  var touchStartX = 0;
  var touchStartY = 0;

  function renderLightbox(index) {
    currentIndex = (index + PROPERTY_ARCHIVE.length) % PROPERTY_ARCHIVE.length;
    var item = PROPERTY_ARCHIVE[currentIndex];
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.caption;
    }
    if (lbCaption) lbCaption.textContent = item.caption;
    if (lbCounter) lbCounter.textContent = (currentIndex + 1) + ' / ' + PROPERTY_ARCHIVE.length;
  }

  function openLightboxBySrc(src) {
    if (!lightbox) return;
    lastFocusedBeforeLightbox = document.activeElement;
    var foundIndex = PROPERTY_ARCHIVE.findIndex(function (item) {
      return item.src === src;
    });
    renderLightbox(foundIndex >= 0 ? foundIndex : 0);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
      lastFocusedBeforeLightbox.focus();
      lastFocusedBeforeLightbox = null;
    }
  }

  document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openLightboxBySrc(trigger.getAttribute('data-lightbox-src'));
    });
  });

  document.querySelectorAll('[data-dual-lightbox]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var key = trigger.getAttribute('data-dual-lightbox');
      var mood = spacesSection ? spacesSection.getAttribute('data-mood') : 'day';
      var pair = DUAL_MAP[key];
      if (pair) {
        openLightboxBySrc(mood === 'night' ? pair.night : pair.day);
      }
    });
  });

  var archiveBtn = document.getElementById('open-full-archive');
  if (archiveBtn) {
    archiveBtn.addEventListener('click', function () {
      openLightboxBySrc(PROPERTY_ARCHIVE[0].src);
    });
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { renderLightbox(currentIndex - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { renderLightbox(currentIndex + 1); });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      if (!lightbox.classList.contains('is-open') || e.changedTouches.length !== 1) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        renderLightbox(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
    if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
  });

  /* ------------------------------------------------------------------------
     5. Copy GPS Coordinates
     ------------------------------------------------------------------------ */
  var copyBtn = document.getElementById('copy-gps-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var coords = '17.232372, 77.926735';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(coords).then(function () {
          copyBtn.textContent = 'Copied';
          setTimeout(function () { copyBtn.textContent = 'Copy'; }, 2200);
        });
      } else {
        copyBtn.textContent = coords;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Direct Inquiry Form -> WhatsApp or Email
     ------------------------------------------------------------------------ */
  var form = document.getElementById('inquiry-form');
  var emailBtn = document.getElementById('submit-email-btn');
  var feedback = document.getElementById('form-feedback');
  var roomSelect = document.getElementById('room-category');

  document.querySelectorAll('[data-select-room]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-select-room');
      if (roomSelect && val) {
        roomSelect.value = val;
      }
      var stayRadio = document.querySelector('input[name="occasion"][value="Weekend / Overnight Stay"]');
      if (stayRadio) {
        stayRadio.checked = true;
      }
    });
  });

  function getInquiryPayload() {
    var name = (document.getElementById('guest-name').value || '').trim();
    var phone = (document.getElementById('guest-phone').value || '').trim();
    var date = (document.getElementById('visit-date').value || '').trim();
    var guests = (document.getElementById('guest-count').value || '').trim();
    var roomCategory = roomSelect ? (roomSelect.value || '').trim() : '';
    var notes = (document.getElementById('visit-notes').value || '').trim();
    var occasionChecked = document.querySelector('input[name="occasion"]:checked');
    var occasion = occasionChecked ? occasionChecked.value : 'Resort Inquiry';

    if (!name || !phone) {
      if (feedback) {
        feedback.textContent = 'Please enter your name and phone number so our desk can respond.';
        feedback.classList.add('is-error');
      }
      return null;
    }

    if (feedback) {
      feedback.classList.remove('is-error');
    }

    var lines = [
      'Hello Daruma Resorts and Convention,',
      'I would like to inquire about availability and rates.',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Visit Type: ' + occasion
    ];
    if (roomCategory) lines.push('Room Category: ' + roomCategory);
    if (date) lines.push('Preferred Date: ' + date);
    if (guests) lines.push('Estimated Guests: ' + guests);
    if (notes) lines.push('Notes: ' + notes);

    return {
      occasion: occasion,
      message: lines.join('\n')
    };
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var payload = getInquiryPayload();
      if (!payload) return;

      var waUrl = 'https://wa.me/919515415666?text=' + encodeURIComponent(payload.message);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (feedback) {
        feedback.textContent = 'Opening WhatsApp with your formatted inquiry for +91 95154 15666.';
      }
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', function () {
      var payload = getInquiryPayload();
      if (!payload) return;

      var subject = 'Daruma Resorts Inquiry — ' + payload.occasion;
      var mailUrl = 'mailto:Darumaresorts@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(payload.message);
      window.location.href = mailUrl;
      if (feedback) {
        feedback.textContent = 'Opening your email client addressed to Darumaresorts@gmail.com.';
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  var revealNodes = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealNodes.forEach(function (el) { observer.observe(el); });
  } else {
    revealNodes.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
