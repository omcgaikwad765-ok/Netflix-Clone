/* ================================================================
   STREAMVAULT — script.js
   Vanilla JavaScript for interactivity and animations.

   TABLE OF CONTENTS:
   1.  DOMContentLoaded — Wait for page to be ready
   2.  Loading Screen
   3.  Navbar Scroll Effect
   4.  Hamburger Mobile Menu
   5.  Search Toggle
   6.  FAQ Accordion
   7.  Hero Form Validation
   8.  Back to Top Button
   9.  Scroll Animations (Intersection Observer)
   10. Footer Year
   11. Keyboard Navigation
   12. Smooth Scroll for Mobile Nav Links
================================================================ */


/* ================================================================
   HOW JAVASCRIPT WORKS WITH HTML:

   - document.getElementById('some-id')  → finds one element by ID
   - document.querySelectorAll('.class') → finds all elements by class
   - element.classList.add('name')       → adds a CSS class
   - element.classList.remove('name')    → removes a CSS class
   - element.classList.toggle('name')    → toggles (adds if missing, removes if present)
   - element.classList.contains('name')  → checks if class exists (returns true/false)
   - element.addEventListener('event', function) → listens for user actions
================================================================ */


/* ================================================================
   1. DOMCONTENTLOADED
   This event fires when HTML is fully parsed (but before images load).
   Wrapping everything in this ensures our elements exist before
   we try to interact with them.
================================================================ */
document.addEventListener('DOMContentLoaded', function () {


  /* ==============================================================
     2. LOADING SCREEN
     We show a loading screen while the page loads,
     then fade it out once everything is ready.
  ============================================================== */

  // Get a reference to the loading screen element
  const loadingScreen = document.getElementById('loading-screen');

  // window.onload fires AFTER all images and resources have loaded
  window.addEventListener('load', function () {

    // Wait 1.2 seconds (for visual effect), then hide the loader
    setTimeout(function () {

      // Add the 'hidden' CSS class — which sets opacity: 0 + visibility: hidden
      loadingScreen.classList.add('hidden');

      // Trigger scroll animations for elements already in view
      checkScrollAnimations();

    }, 1200); // 1200ms = 1.2 seconds
  });


  /* ==============================================================
     3. NAVBAR SCROLL EFFECT
     When the user scrolls past 80px, add a dark background to
     the navbar so it's readable over content below the hero.
  ============================================================== */

  const navbar = document.getElementById('navbar');

  // 'scroll' event fires every time the user scrolls
  window.addEventListener('scroll', function () {

    // window.scrollY = how many pixels the user has scrolled down
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');    // Adds dark background
    } else {
      navbar.classList.remove('scrolled'); // Removes it at top
    }

    // Also check/update Back to Top button visibility (see section 8)
    updateBackToTopVisibility();

    // Re-check which elements are in viewport on each scroll
    checkScrollAnimations();
  });


  /* ==============================================================
     4. HAMBURGER MOBILE MENU
     Toggles the mobile navigation dropdown open/closed.
  ============================================================== */

  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu   = document.getElementById('mobile-menu');

  if (hamburgerBtn && mobileMenu) {

    hamburgerBtn.addEventListener('click', function () {

      // Toggle the 'open' class on both the button and menu
      const isOpen = hamburgerBtn.classList.toggle('open');
      mobileMenu.classList.toggle('open');

      // Update ARIA attributes for screen readers
      // aria-expanded tells assistive tech if menu is open or closed
      hamburgerBtn.setAttribute('aria-expanded', isOpen.toString());
      mobileMenu.setAttribute('aria-hidden', (!isOpen).toString());
    });

    // Close mobile menu when any link inside it is clicked
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburgerBtn.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });

    // Close mobile menu when clicking outside of it
    document.addEventListener('click', function (event) {
      // event.target = the element that was clicked
      // .closest() checks if element or any parent matches selector
      const clickedInsideMenu = mobileMenu.contains(event.target);
      const clickedHamburger  = hamburgerBtn.contains(event.target);

      if (!clickedInsideMenu && !clickedHamburger && mobileMenu.classList.contains('open')) {
        hamburgerBtn.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      }
    });
  }


  /* ==============================================================
     5. SEARCH TOGGLE
     Click the search icon to slide open a search input field.
  ============================================================== */

  const searchBtn     = document.getElementById('search-btn');
  const searchWrapper = document.getElementById('search-wrapper');
  const searchInput   = document.getElementById('search-input');

  if (searchBtn && searchWrapper && searchInput) {

    searchBtn.addEventListener('click', function () {

      const isOpen = searchWrapper.classList.toggle('open');

      // Update ARIA for screen readers
      searchBtn.setAttribute('aria-expanded', isOpen.toString());

      // If opening, focus the input so user can type immediately
      if (isOpen) {
        // Small delay to let the CSS animation finish first
        setTimeout(function () {
          searchInput.focus();
        }, 150);
      }
    });

    // Close search when user presses Escape key
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        searchWrapper.classList.remove('open');
        searchBtn.setAttribute('aria-expanded', 'false');
        searchBtn.focus(); // Return focus to button
      }
    });

    // Close search when clicking outside
    document.addEventListener('click', function (event) {
      const clickedInsideSearch = searchWrapper.contains(event.target);
      const clickedSearchBtn    = searchBtn.contains(event.target);

      if (!clickedInsideSearch && !clickedSearchBtn && searchWrapper.classList.contains('open')) {
        searchWrapper.classList.remove('open');
        searchBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }


  /* ==============================================================
     6. FAQ ACCORDION
     Click a question to toggle its answer open/closed.
     Only one answer can be open at a time.
  ============================================================== */

  // Get all FAQ item containers
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {

    // The clickable question button
    const questionBtn = item.querySelector('.faq-question');
    // The answer panel
    const answerPanel = item.querySelector('.faq-answer');

    if (!questionBtn || !answerPanel) return; // Safety check

    questionBtn.addEventListener('click', function () {

      // Check if THIS item is currently open
      const isCurrentlyOpen = item.classList.contains('active');

      // ---- Close ALL FAQ items first ----
      faqItems.forEach(function (otherItem) {
        otherItem.classList.remove('active');

        const otherQuestion = otherItem.querySelector('.faq-question');
        const otherAnswer   = otherItem.querySelector('.faq-answer');

        if (otherQuestion) {
          otherQuestion.setAttribute('aria-expanded', 'false');
        }
        if (otherAnswer) {
          otherAnswer.classList.remove('open');
        }
      });

      // ---- If this item was CLOSED, open it ----
      if (!isCurrentlyOpen) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
        answerPanel.classList.add('open');
      }
      // If it WAS open, it's now closed (already handled above)
    });
  });


  /* ==============================================================
     7. HERO FORM VALIDATION
     Validates the email input before submission.
  ============================================================== */

  const heroForm  = document.getElementById('hero-form');
  const heroEmail = document.getElementById('hero-email');
  const heroError = document.getElementById('hero-error');

  if (heroForm && heroEmail && heroError) {

    heroForm.addEventListener('submit', function (event) {

      // Prevent the page from reloading (default form behavior)
      event.preventDefault();

      // Get the email value and remove whitespace from start/end
      const emailValue = heroEmail.value.trim();

      // Simple email validation using a Regular Expression (regex)
      // This pattern checks for basic "something@something.something" format
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (emailValue === '') {
        // Empty field
        showError('Please enter your email address.');
        shakeInput();

      } else if (!emailPattern.test(emailValue)) {
        // Invalid format
        showError('Please enter a valid email address.');
        shakeInput();

      } else {
        // Valid email! Show success
        clearError();
        showSuccess(emailValue);
      }
    });

    // Clear error message when user starts typing again
    heroEmail.addEventListener('input', function () {
      clearError();
    });

    // Helper function: show an error message
    function showError(message) {
      heroError.textContent = message;
      heroError.style.color = '#ff6b6b';
      heroEmail.classList.add('invalid');
    }

    // Helper function: clear error state
    function clearError() {
      heroError.textContent = '';
      heroEmail.classList.remove('invalid');
    }

    // Helper function: shake the input to signal error
    function shakeInput() {
      // Remove class then re-add it to restart animation
      heroEmail.classList.remove('invalid');
      // Force reflow (browser recalculation) before re-adding
      void heroEmail.offsetWidth;
      heroEmail.classList.add('invalid');
    }

    // Helper function: show success state
    function showSuccess(email) {
      heroError.style.color = '#4caf50';
      heroError.textContent = '✓ Great! Redirecting you to sign up with ' + email + '...';
      heroEmail.style.borderColor = '#4caf50';

      // Clear success message after 3 seconds
      setTimeout(function () {
        clearError();
        heroEmail.value = '';
        heroEmail.style.borderColor = '';
      }, 3000);
    }
  }


  /* ==============================================================
     8. BACK TO TOP BUTTON
     Shows a button that scrolls back to the top of the page.
  ============================================================== */

  const backToTopBtn = document.getElementById('back-to-top');

  // Called on scroll to show/hide the button
  function updateBackToTopVisibility() {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      // Smooth scroll to very top of page
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }


  /* ==============================================================
     9. SCROLL ANIMATIONS (Intersection Observer)
     
     IntersectionObserver watches elements and fires a callback
     when they enter or leave the viewport (visible screen area).
     
     This is the MODERN, PERFORMANT way to do scroll animations.
     It's much better than checking scroll position in a loop!
  ============================================================== */

  // Select all elements that should animate on scroll
  // We'll add .fade-in-up class to key elements below
  const animatedElements = document.querySelectorAll(
    '.section-header, .movie-card, .category-card, .feature-card, .faq-item, .cta-content'
  );

  // Add fade-in-up class to all these elements
  animatedElements.forEach(function (el, index) {
    el.classList.add('fade-in-up');

    // Add staggered delay for groups of similar elements
    // This makes cards animate one-by-one instead of all at once
    const delay = (index % 4) * 0.1; // 0, 0.1, 0.2, 0.3, then repeats
    el.style.transitionDelay = delay + 's';
  });

  // Create the observer
  // 'threshold: 0.1' means fire when 10% of element is visible
  const scrollObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Element is visible — animate it in
          entry.target.classList.add('visible');
          // Stop observing once animated (no need to watch it anymore)
          scrollObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px' // Fire 50px before element reaches viewport bottom
    }
  );

  // Start observing each animated element
  animatedElements.forEach(function (el) {
    scrollObserver.observe(el);
  });

  // Also observe the hero content separately (it needs .visible immediately)
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.classList.add('fade-in-up');
    // Hero is immediately visible, so add .visible after a short delay
    setTimeout(function () {
      heroContent.classList.add('visible');
    }, 1400); // Appears just after loading screen hides
  }

  // Manual check function (used on load and scroll)
  function checkScrollAnimations() {
    const nonObservedElements = document.querySelectorAll('.fade-in-up:not(.visible)');
    nonObservedElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      // getBoundingClientRect().top = distance from top of viewport
      if (rect.top < window.innerHeight - 50) {
        el.classList.add('visible');
      }
    });
  }


  /* ==============================================================
     10. FOOTER YEAR
     Automatically updates copyright year — no manual updates needed!
  ============================================================== */

  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    // new Date().getFullYear() returns the current year (e.g., 2025)
    yearSpan.textContent = new Date().getFullYear();
  }


  /* ==============================================================
     11. KEYBOARD NAVIGATION
     Makes movie cards keyboard-accessible.
     Users can press Enter or Space to "click" a card.
  ============================================================== */

  const movieCards = document.querySelectorAll('.movie-card');

  movieCards.forEach(function (card) {
    card.addEventListener('keydown', function (event) {
      // Enter (13) or Space (32) key
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault(); // Prevent page scroll on Space
        // Trigger a click on the play button inside this card
        const playBtn = card.querySelector('.play-btn');
        if (playBtn) {
          playBtn.click();
        }
      }
    });
  });


  /* ==============================================================
     12. SMOOTH SCROLL FOR MOBILE NAV LINKS
     Handles anchor links (like #trending) with smooth scrolling
     and accounts for the fixed navbar height.
  ============================================================== */

  // Select all links that point to an ID on the same page (#something)
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {

      // Get the href value, e.g. "#trending"
      const href = link.getAttribute('href');

      // Ignore pure "#" links (like logo/home links)
      if (href === '#') return;

      // Find the target element
      const targetElement = document.querySelector(href);

      if (targetElement) {
        event.preventDefault(); // Stop default jump behavior

        // Calculate the position to scroll to
        // We subtract navbar height so content isn't hidden behind it
        const navbarHeight = navbar ? navbar.offsetHeight : 72;
        const targetPosition = targetElement.getBoundingClientRect().top
                               + window.scrollY
                               - navbarHeight
                               - 20; // 20px extra breathing room

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  /* ==============================================================
     BONUS: MOVIE CARD PLAY BUTTON
     Shows a notification when play is clicked.
     In a real app, this would open a video player!
  ============================================================== */

  const playButtons = document.querySelectorAll('.play-btn');

  playButtons.forEach(function (btn) {
    btn.addEventListener('click', function (event) {

      // Stop the click from bubbling up to the card
      event.stopPropagation();

      // Get the movie title from the nearby heading
      const card      = btn.closest('.movie-card');
      const titleEl   = card ? card.querySelector('.movie-card-title') : null;
      const movieName = titleEl ? titleEl.textContent : 'this movie';

      // Show a toast notification
      showToast('Now playing: ' + movieName);
    });
  });


  /* ==============================================================
     TOAST NOTIFICATION
     Small popup message that appears briefly then disappears.
  ============================================================== */

  function showToast(message) {

    // Check if a toast already exists and remove it
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
      existingToast.remove();
    }

    // Create a new <div> element for the toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.setAttribute('role', 'status');  // Screen reader friendly
    toast.setAttribute('aria-live', 'polite');

    // Style the toast with inline styles
    // (We could also put these in CSS, but this is a good demo of JS styling!)
    Object.assign(toast.style, {
      position:        'fixed',
      bottom:          '5rem',
      left:            '50%',
      transform:       'translateX(-50%) translateY(20px)',
      background:      'rgba(30, 30, 30, 0.95)',
      color:           '#ffffff',
      padding:         '0.75rem 1.5rem',
      borderRadius:    '50px',
      fontSize:        '0.875rem',
      fontWeight:      '600',
      fontFamily:      "'Poppins', sans-serif",
      border:          '1px solid rgba(229, 9, 20, 0.4)',
      boxShadow:       '0 8px 30px rgba(0,0,0,0.5)',
      zIndex:          '9000',
      opacity:         '0',
      transition:      'all 0.3s ease',
      whiteSpace:      'nowrap',
      backdropFilter:  'blur(12px)',
    });

    // Add to page
    document.body.appendChild(toast);

    // Animate in (use setTimeout to trigger CSS transition)
    setTimeout(function () {
      toast.style.opacity  = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    // Animate out and remove after 2.5 seconds
    setTimeout(function () {
      toast.style.opacity   = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';

      // Remove from DOM after fade-out animation completes
      setTimeout(function () {
        toast.remove();
      }, 300);

    }, 2500);
  }


  /* ==============================================================
     BONUS: MOVIE SCROLL ARROWS
     Add scroll left/right arrow buttons dynamically to the
     movie carousel for better UX (especially on desktop).
  ============================================================== */

  const scrollContainer = document.querySelector('.movies-scroll-container');

  if (scrollContainer) {

    // Create wrapper to hold arrows + scroll container
    const scrollWrapper = document.createElement('div');
    scrollWrapper.style.position = 'relative';

    // Insert wrapper before scroll container in DOM
    scrollContainer.parentNode.insertBefore(scrollWrapper, scrollContainer);
    scrollWrapper.appendChild(scrollContainer);

    // Arrow button factory function
    function createArrowBtn(direction) {
      const btn = document.createElement('button');
      btn.className = 'scroll-arrow scroll-arrow-' + direction;
      btn.setAttribute('aria-label', direction === 'left' ? 'Scroll left' : 'Scroll right');

      btn.innerHTML = direction === 'left'
        ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>';

      // Shared arrow button styles
      Object.assign(btn.style, {
        position:     'absolute',
        top:          '50%',
        transform:    'translateY(-50%)',
        zIndex:       '20',
        width:        '48px',
        height:       '48px',
        borderRadius: '50%',
        background:   'rgba(20,20,20,0.9)',
        border:       '1px solid rgba(255,255,255,0.15)',
        color:        '#ffffff',
        display:      'flex',
        alignItems:   'center',
        justifyContent: 'center',
        cursor:       'pointer',
        backdropFilter: 'blur(8px)',
        transition:   'all 0.2s ease',
        opacity:      '0.9',
      });

      // Position
      if (direction === 'left') {
        btn.style.left = '8px';
      } else {
        btn.style.right = '8px';
      }

      btn.addEventListener('mouseenter', function () {
        btn.style.background = '#E50914';
        btn.style.borderColor = '#E50914';
        btn.style.opacity = '1';
        btn.style.transform = 'translateY(-50%) scale(1.1)';
      });

      btn.addEventListener('mouseleave', function () {
        btn.style.background = 'rgba(20,20,20,0.9)';
        btn.style.borderColor = 'rgba(255,255,255,0.15)';
        btn.style.opacity = '0.9';
        btn.style.transform = 'translateY(-50%) scale(1)';
      });

      btn.querySelector('svg').style.width = '22px';
      btn.querySelector('svg').style.height = '22px';

      return btn;
    }

    const leftArrow  = createArrowBtn('left');
    const rightArrow = createArrowBtn('right');

    // Scroll the container when arrows are clicked
    const scrollAmount = 600; // pixels to scroll per click

    leftArrow.addEventListener('click', function () {
      scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    rightArrow.addEventListener('click', function () {
      scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    scrollWrapper.appendChild(leftArrow);
    scrollWrapper.appendChild(rightArrow);
  }


  // ---- ALL INITIALIZATION COMPLETE ----
  console.log('StreamVault initialized successfully! 🎬');

}); // End of DOMContentLoaded
