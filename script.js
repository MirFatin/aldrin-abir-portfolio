/* ============================================================
   ALDRIN ABIR — CREATIVE PORTFOLIO
   High-Performance Vanilla JS Architecture
   Smooth Cursor · Timeline Playhead · Intersection Reveals · Counters
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 0. Lenis Ultra-Smooth Inertia Scroll Engine ───────── */
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential luxury spring decay
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.8,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  /* ── 1. Unified 120fps Scroll Pipeline (Zero Layout Thrashing) ── */
  const scrollProgress = document.getElementById('scrollProgress');
  const topNavBar = document.getElementById('topNavBar');
  const topNavLinks = document.querySelectorAll('.top-nav-link');
  const navSections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const floatingDock = document.getElementById('floatingDock');
  const floatingChatTrigger = document.getElementById('floatingChatTrigger');
  const reelScrollTrack = document.getElementById('reelScrollTrack');
  const reelExpandingContainer = document.getElementById('reelExpandingContainer');

  function updateReelScrollExpansion() {
    if (!reelScrollTrack || !reelExpandingContainer || window.innerWidth <= 768) return;

    const rect = reelScrollTrack.getBoundingClientRect();
    const windowH = window.innerHeight;
    
    // Calculate scroll progress from 0 when track top enters viewport, to 1
    const totalTrackDist = rect.height - windowH;
    if (totalTrackDist <= 0) return;

    const scrolledDist = -rect.top;
    let progress = Math.max(0, Math.min(1, scrolledDist / (totalTrackDist * 0.75)));

    // Pure hardware-accelerated GPU scale and border-radius (zero layout reflows)
    const scale = 0.82 + (progress * 0.18);
    const radius = Math.max(8, 28 - (progress * 20));

    reelExpandingContainer.style.transform = `scale(${scale})`;
    reelExpandingContainer.style.borderRadius = `${radius}px`;
  }

  function handleUnifiedScroll(scrollPos) {
    // 1a. GPU-Accelerated Scroll Progress Bar (scaleX)
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0 && scrollProgress) {
      const progress = scrollPos / totalHeight;
      scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    }

    // 1b. Architectural Top Navigation Elevation
    if (topNavBar) {
      if (scrollPos > 40) {
        topNavBar.classList.add('nav-scrolled');
      } else {
        topNavBar.classList.remove('nav-scrolled');
      }
    }

    // 1c. Back To Top & Floating Controls (Revealed after leaving clean hero)
    if (backToTopBtn) {
      if (scrollPos > 450) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    }

    if (floatingChatTrigger) {
      if (scrollPos > 320) {
        floatingChatTrigger.classList.add('is-visible');
      } else {
        floatingChatTrigger.classList.remove('is-visible');
      }
    }

    // 1d. Cinematic Showreel GPU Expansion
    updateReelScrollExpansion();
  }

  if (lenis) {
    lenis.on('scroll', (e) => handleUnifiedScroll(e.scroll));
  }
  window.addEventListener('scroll', () => handleUnifiedScroll(window.scrollY), { passive: true });
  handleUnifiedScroll(window.scrollY || 0);

  // 1e. Zero-Layout-Thrashing Active Nav Indicator for Floating Dock
  const dockLinks = document.querySelectorAll('.dock-item-link, .dock-brand-link');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        dockLinks.forEach(link => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-25% 0px -50% 0px',
    threshold: 0
  });

  navSections.forEach(sec => navObserver.observe(sec));

  // 1f. Smooth Scroll Anchor Navigation
  function scrollToTarget(target) {
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -30, duration: 1.25 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  dockLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        scrollToTarget(document.querySelector(href));
      }
    });
  });

  const processTeaserBtn = document.getElementById('processTeaserBtn');
  if (processTeaserBtn) {
    processTeaserBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const reelSection = document.getElementById('reel');
      if (reelSection) scrollToTarget(reelSection);
    });
  }


  /* ── 2. Custom Magnetic Cursor with Lerp Physics ──────────── */
  const cursor = document.getElementById('customCursor');
  const cursorDot = cursor ? cursor.querySelector('.cursor-dot') : null;
  const cursorRing = cursor ? cursor.querySelector('.cursor-ring') : null;
  const cursorLabel = cursor ? cursor.querySelector('.cursor-label') : null;

  if (cursor && window.innerWidth > 768) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDot) {
        cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }
    });

    function renderCursor() {
      // Lerp smoothing (0.15 factor for crisp responsiveness)
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      if (cursorRing) {
        cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      if (cursorLabel) {
        cursorLabel.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }

      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    // Cursor Context-Aware States
    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const type = el.getAttribute('data-cursor');
        document.body.classList.remove('cursor-hover', 'cursor-view', 'cursor-play');

        if (type === 'VIEW') {
          document.body.classList.add('cursor-view');
          if (cursorLabel) cursorLabel.textContent = 'VIEW';
        } else if (type === 'PLAY') {
          document.body.classList.add('cursor-play');
          if (cursorLabel) cursorLabel.textContent = 'PLAY';
        } else if (type === 'SCROLL') {
          document.body.classList.add('cursor-view');
          if (cursorLabel) cursorLabel.textContent = 'SCROLL';
        } else if (type === 'LINK') {
          document.body.classList.add('cursor-hover');
        }
      });

      el.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover', 'cursor-view', 'cursor-play');
        if (cursorLabel) cursorLabel.textContent = '';
      });
    });

    // Standard anchors and buttons
    document.querySelectorAll('a, button, .app-icon-badge, .service-cyan-pill').forEach((el) => {
      if (!el.hasAttribute('data-cursor')) {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
      }
    });

    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursor.style.opacity = '1';
    });
  }


  /* ── 2b. Synthesized Ambient Spatial UI Audio FX Engine ──────── */
  const audioFx = {
    ctx: null,
    enabled: true,
    lastHoverTime: 0,
    init() {
      const saved = localStorage.getItem('aldrin_audio_fx');
      this.enabled = saved !== 'false';
      this.updateButton();

      const toggleBtn = document.getElementById('audioFxToggle');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
          e.preventDefault();
          this.toggle();
        });
      }

      // Micro-haptic sound events on interactive elements
      document.addEventListener('mouseover', (e) => {
        const target = e.target.closest('a, button, .pricing-card, .pricing-addon-label, .faq-category-pill, .faq-trigger, .work-slide, .service-focus-item, .sound-pill, .palette-chip');
        if (target && !target.dataset.audioBoundHover) {
          target.dataset.audioBoundHover = 'true';
          target.addEventListener('mouseenter', () => this.playHover());
        }
      }, { passive: true });

      document.addEventListener('click', (e) => {
        const btn = e.target.closest('button, .pricing-addon-label, .faq-category-pill, .faq-trigger, .work-slide, .pricing-lock-btn, .service-drawer-cta-btn');
        if (btn && btn.id !== 'audioFxToggle') {
          this.playClick();
        }
      }, { passive: true });
    },
    getCtx() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    playHover() {
      if (!this.enabled) return;
      const nowMs = performance.now();
      if (nowMs - this.lastHoverTime < 60) return; // Debounce rapid hovering
      this.lastHoverTime = nowMs;
      try {
        const ctx = this.getCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.045);
      } catch (err) {}
    },
    playClick() {
      if (!this.enabled) return;
      try {
        const ctx = this.getCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1050, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.06);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.065);
      } catch (err) {}
    },
    playDrawerOpen() {
      if (!this.enabled) return;
      try {
        const ctx = this.getCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        [392, 523.25, 659.25].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.035);
          gain.gain.setValueAtTime(0.02, now + idx * 0.035);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.035 + 0.18);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.035);
          osc.stop(now + idx * 0.035 + 0.2);
        });
      } catch (err) {}
    },
    playToggle() {
      if (!this.enabled) return;
      try {
        const ctx = this.getCtx();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.setValueAtTime(780, now + 0.06);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } catch (err) {}
    },
    toggle() {
      this.enabled = !this.enabled;
      localStorage.setItem('aldrin_audio_fx', this.enabled ? 'true' : 'false');
      this.updateButton();
      if (this.enabled) {
        this.playToggle();
        if (typeof showToast === 'function') showToast('Spatial UI Audio FX Enabled');
      } else {
        if (typeof showToast === 'function') showToast('Spatial UI Audio FX Muted');
      }
    },
    updateButton() {
      const btn = document.getElementById('audioFxToggle');
      const statusLbl = document.getElementById('audioStatusLabel');
      if (!btn) return;
      if (this.enabled) {
        btn.classList.remove('is-muted');
        btn.setAttribute('aria-label', 'Mute UI micro-sound effects');
        btn.setAttribute('title', 'Audio FX: Enabled (Click to Mute)');
        if (statusLbl) statusLbl.textContent = 'SOUND ON';
      } else {
        btn.classList.add('is-muted');
        btn.setAttribute('aria-label', 'Enable UI micro-sound effects');
        btn.setAttribute('title', 'Audio FX: Muted (Click to Enable)');
        if (statusLbl) statusLbl.textContent = 'MUTED';
      }
    }
  };

  audioFx.init();


  /* ── 3. Magnetic CTA Button Physics (Awwwards Style) ────────── */
  if (window.innerWidth > 768) {
    const magneticElements = document.querySelectorAll(
      '#ctaMagneticBtn, .hero-primary-cta, .hero-secondary-cta, .top-nav-cta-btn, .dock-cta-btn, .coverflow-nav-btn'
    );
    magneticElements.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - btnCenterX) * 0.22;
        const deltaY = (e.clientY - btnCenterY) * 0.22;
        btn.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.03)`;
        btn.style.transition = 'transform 0.08s ease-out';
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        btn.style.transform = 'translate(0px, 0px) scale(1)';
      });
    });
  }


  /* ── 4. Hero Video Controller & Interactive Scrubber ─────── */
  const heroVideo = document.getElementById('heroVideo');
  const heroPlayToggle = document.getElementById('heroPlayToggle');
  const heroIconPause = document.getElementById('heroIconPause');
  const heroIconPlay = document.getElementById('heroIconPlay');
  const heroSoundToggle = document.getElementById('heroSoundToggle');
  const heroIconMuted = document.getElementById('heroIconMuted');
  const heroIconUnmuted = document.getElementById('heroIconUnmuted');
  const heroScrubberWrap = document.getElementById('heroScrubberWrap');
  const heroScrubberTrack = document.getElementById('heroScrubberTrack');
  const heroScrubberProgress = document.getElementById('heroScrubberProgress');
  const heroScrubberThumb = document.getElementById('heroScrubberThumb');

  if (heroVideo) {
    // Autoplay guarantee
    heroVideo.muted = true;
    const playPromise = heroVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback if browser requires user gesture
        if (heroPlayToggle) {
          heroPlayToggle.classList.add('is-paused');
          if (heroIconPause) heroIconPause.style.display = 'none';
          if (heroIconPlay) heroIconPlay.style.display = 'block';
        }
      });
    }

    // Play/Pause State Synchronization
    function updatePlayState(isPlaying) {
      if (heroPlayToggle) {
        if (isPlaying) {
          heroPlayToggle.classList.remove('is-paused');
          if (heroIconPause) heroIconPause.style.display = 'block';
          if (heroIconPlay) heroIconPlay.style.display = 'none';
        } else {
          heroPlayToggle.classList.add('is-paused');
          if (heroIconPause) heroIconPause.style.display = 'none';
          if (heroIconPlay) heroIconPlay.style.display = 'block';
        }
      }
    }

    heroVideo.addEventListener('play', () => updatePlayState(true));
    heroVideo.addEventListener('pause', () => updatePlayState(false));

    if (heroPlayToggle) {
      heroPlayToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (heroVideo.paused) {
          heroVideo.play();
        } else {
          heroVideo.pause();
        }
      });
    }


    // Audio Mute/Unmute Toggle
    if (heroSoundToggle) {
      heroSoundToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        heroVideo.muted = !heroVideo.muted;
        if (heroVideo.muted) {
          if (heroIconMuted) heroIconMuted.style.display = 'block';
          if (heroIconUnmuted) heroIconUnmuted.style.display = 'none';
          heroSoundToggle.setAttribute('aria-label', 'Unmute audio');
        } else {
          if (heroIconMuted) heroIconMuted.style.display = 'none';
          if (heroIconUnmuted) heroIconUnmuted.style.display = 'block';
          heroSoundToggle.setAttribute('aria-label', 'Mute audio');
        }
      });
    }

    // Real-Time Scrubber Progress Update
    let isScrubbing = false;

    heroVideo.addEventListener('timeupdate', () => {
      if (!isScrubbing && heroVideo.duration) {
        const percent = (heroVideo.currentTime / heroVideo.duration) * 100;
        if (heroScrubberProgress) heroScrubberProgress.style.width = `${percent}%`;
        if (heroScrubberThumb) heroScrubberThumb.style.left = `${percent}%`;
      }
    });

    // Scrubber Seeking (Click & Drag)
    function seekFromEvent(e) {
      if (!heroScrubberTrack || !heroVideo.duration) return;
      const rect = heroScrubberTrack.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      heroVideo.currentTime = pos * heroVideo.duration;
      const percent = pos * 100;
      if (heroScrubberProgress) heroScrubberProgress.style.width = `${percent}%`;
      if (heroScrubberThumb) heroScrubberThumb.style.left = `${percent}%`;
    }

    if (heroScrubberWrap) {
      heroScrubberWrap.addEventListener('mousedown', (e) => {
        isScrubbing = true;
        seekFromEvent(e);

        const onMouseMove = (moveEvent) => {
          if (isScrubbing) seekFromEvent(moveEvent);
        };

        const onMouseUp = () => {
          isScrubbing = false;
          window.removeEventListener('mousemove', onMouseMove);
          window.removeEventListener('mouseup', onMouseUp);
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
      });

      // Mobile Touch Scrubbing
      heroScrubberWrap.addEventListener('touchstart', (e) => {
        isScrubbing = true;
        if (e.touches && e.touches[0]) seekFromEvent(e.touches[0]);
      }, { passive: true });

      heroScrubberWrap.addEventListener('touchmove', (e) => {
        if (isScrubbing && e.touches && e.touches[0]) seekFromEvent(e.touches[0]);
      }, { passive: true });

      heroScrubberWrap.addEventListener('touchend', () => {
        isScrubbing = false;
      });
    }
  }

  /* ── 4b. About Creative Process Video Controls ───────────────── */
  const aboutProcessCard = document.getElementById('aboutProcessCard');
  const aboutProcessVideo = document.getElementById('aboutProcessVideo');
  const aboutPlayToggle = document.getElementById('aboutPlayToggle');
  const aboutPlayIcon = document.getElementById('aboutPlayIcon');
  const aboutPauseIcon = document.getElementById('aboutPauseIcon');
  const aboutSoundToggle = document.getElementById('aboutSoundToggle');
  const aboutSoundOnIcon = document.getElementById('aboutSoundOnIcon');
  const aboutSoundOffIcon = document.getElementById('aboutSoundOffIcon');

  if (aboutProcessVideo) {
    // Muted; playback starts when it scrolls into view (see section 28)
    aboutProcessVideo.muted = true;

    function updateAboutPlayUI(isPlaying) {
      if (aboutPlayToggle) {
        if (isPlaying) {
          aboutPlayToggle.classList.remove('is-paused');
          if (aboutPlayIcon) aboutPlayIcon.style.display = 'none';
          if (aboutPauseIcon) aboutPauseIcon.style.display = 'block';
          aboutPlayToggle.setAttribute('aria-label', 'Pause process video');
        } else {
          aboutPlayToggle.classList.add('is-paused');
          if (aboutPlayIcon) aboutPlayIcon.style.display = 'block';
          if (aboutPauseIcon) aboutPauseIcon.style.display = 'none';
          aboutPlayToggle.setAttribute('aria-label', 'Play process video');
        }
      }
    }

    function updateAboutSoundUI(isMuted) {
      if (aboutSoundToggle) {
        if (isMuted) {
          if (aboutSoundOnIcon) aboutSoundOnIcon.style.display = 'none';
          if (aboutSoundOffIcon) aboutSoundOffIcon.style.display = 'block';
          aboutSoundToggle.setAttribute('aria-label', 'Unmute process video');
        } else {
          if (aboutSoundOnIcon) aboutSoundOnIcon.style.display = 'block';
          if (aboutSoundOffIcon) aboutSoundOffIcon.style.display = 'none';
          aboutSoundToggle.setAttribute('aria-label', 'Mute process video');
        }
      }
    }

    aboutProcessVideo.addEventListener('play', () => updateAboutPlayUI(true));
    aboutProcessVideo.addEventListener('pause', () => updateAboutPlayUI(false));

    function toggleAboutPlay() {
      if (aboutProcessVideo.paused) {
        aboutProcessVideo.play().catch(() => {});
      } else {
        aboutProcessVideo.pause();
      }
    }

    if (aboutPlayToggle) {
      aboutPlayToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleAboutPlay();
      });
    }

    if (aboutSoundToggle) {
      aboutSoundToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        aboutProcessVideo.muted = !aboutProcessVideo.muted;
        updateAboutSoundUI(aboutProcessVideo.muted);
      });
    }

    if (aboutProcessCard) {
      // Clicking card toggles play/pause
      aboutProcessCard.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        toggleAboutPlay();
      });

      // Keyboard accessibility (Space or Enter to toggle play)
      aboutProcessCard.addEventListener('keydown', (e) => {
        if (e.target === aboutProcessCard && (e.key === ' ' || e.key === 'Enter')) {
          e.preventDefault();
          toggleAboutPlay();
        }
      });
    }
  }

  /* ── 4c. Earth Globe Background Video Auto-Play on View ─────── */
  const earthGlobeVideo = document.getElementById('earthGlobeVideo');
  if (earthGlobeVideo) {
    earthGlobeVideo.muted = true;
    const globeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          earthGlobeVideo.play().catch(() => {});
        } else {
          earthGlobeVideo.pause();
        }
      });
    }, {
      threshold: 0.05
    });
    globeObserver.observe(earthGlobeVideo);
  }


  /* ── 5. IntersectionObserver Scroll Reveal ─────────────────── */
  const revealElements = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el) => revealObserver.observe(el));


  /* ── 5b. Tools Icons Animate In & Out Scroll Observer ───────── */
  const toolsSection = document.getElementById('tools');
  const toolsIconsRow = document.querySelector('.tools-icons-row');
  if (toolsSection && toolsIconsRow) {
    let ambientTimer = null;
    const toolsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate IN: trigger staggered spring entrance
          toolsIconsRow.classList.remove('is-out-view');
          toolsIconsRow.classList.add('is-in-view');
          clearTimeout(ambientTimer);
          ambientTimer = setTimeout(() => {
            if (toolsIconsRow.classList.contains('is-in-view')) {
              toolsIconsRow.classList.add('is-ambient-active');
            }
          }, 850);
        } else {
          // Animate OUT: trigger exit animation
          clearTimeout(ambientTimer);
          toolsIconsRow.classList.remove('is-ambient-active');
          toolsIconsRow.classList.remove('is-in-view');
          toolsIconsRow.classList.add('is-out-view');
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -30px 0px'
    });
    toolsObserver.observe(toolsSection);

    // Audio click feedback & accessible keyboard support on tool badges
    toolsIconsRow.querySelectorAll('.app-icon-badge').forEach((badge) => {
      badge.setAttribute('tabindex', '0');
      badge.setAttribute('role', 'button');
      badge.setAttribute('data-cursor', 'CLICK');
      badge.addEventListener('click', () => {
        if (typeof audioFx !== 'undefined') {
          audioFx.playClick();
        }
      });
      badge.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          badge.click();
        }
      });
    });
  }


  /* ── 6. Eased Stat Counters Animation ──────────────────────── */
  const statDigits = document.querySelectorAll('.stat-digit');

  function animateDigit(el) {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const duration = 2000;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Exponential ease-out
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(eased * target);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  const statsSection = document.querySelector('.projects-stats-bar');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          statDigits.forEach((digit) => animateDigit(digit));
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    statsObserver.observe(statsSection);
  }


  /* ── 7. Interactive Play Simulation for Video Cards ───────── */
  document.querySelectorAll('.about-media-card, .ai-player-mockup, .studio-reel-frame').forEach((card) => {
    card.addEventListener('click', () => {
      const playBtn = card.querySelector('.play-circle-btn, .ai-play-btn-large, .reel-play-button');
      if (playBtn) {
        playBtn.style.transform = 'scale(0.85)';
        setTimeout(() => {
          playBtn.style.transform = 'scale(1.15)';
        }, 150);
      }
    });
  });





  /* ── 10. Toast Notification System ──────────────────────── */
  const portfolioToast = document.getElementById('portfolioToast');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(msg, duration = 3200) {
    if (!portfolioToast || !toastMessage) return;
    toastMessage.textContent = msg;
    portfolioToast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      portfolioToast.classList.remove('is-visible');
    }, duration);
  }

  /* ── 10b. Interactive Contact & Booking Drawer ───────────── */
  const contactDrawerOverlay = document.getElementById('contactDrawerOverlay');
  const contactDrawerClose = document.getElementById('contactDrawerClose');
  const chatTrigger = document.getElementById('floatingChatTrigger');
  const dockCtaBtn = document.getElementById('dockCtaBtn');
  const quickCopyEmailBtn = document.getElementById('quickCopyEmailBtn');
  const drawerInquiryForm = document.getElementById('drawerInquiryForm');

  function openContactDrawer(e) {
    if (e) e.preventDefault();
    if (typeof audioFx !== 'undefined') audioFx.playDrawerOpen();
    if (contactDrawerOverlay) {
      if (lenis) lenis.stop();
      contactDrawerOverlay.classList.add('is-active');
      contactDrawerOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const firstInput = document.getElementById('inquiryName');
      if (firstInput) setTimeout(() => firstInput.focus(), 150);
    }
  }

  function closeContactDrawer() {
    if (contactDrawerOverlay) {
      if (lenis) lenis.start();
      contactDrawerOverlay.classList.remove('is-active');
      contactDrawerOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  const topNavBookBtn = document.getElementById('topNavBookBtn');
  const heroStartProjectBtn = document.getElementById('heroStartProjectBtn');

  if (chatTrigger) chatTrigger.addEventListener('click', openContactDrawer);
  if (dockCtaBtn) dockCtaBtn.addEventListener('click', openContactDrawer);
  if (topNavBookBtn) topNavBookBtn.addEventListener('click', openContactDrawer);
  if (heroStartProjectBtn) heroStartProjectBtn.addEventListener('click', openContactDrawer);
  if (contactDrawerClose) contactDrawerClose.addEventListener('click', closeContactDrawer);

  if (contactDrawerOverlay) {
    contactDrawerOverlay.addEventListener('click', (e) => {
      if (e.target === contactDrawerOverlay) closeContactDrawer();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactDrawerOverlay && contactDrawerOverlay.classList.contains('is-active')) {
      closeContactDrawer();
    }
  });

  if (quickCopyEmailBtn) {
    quickCopyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = 'aldrinabir43@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          showToast(`Copied ${email} to clipboard!`);
        }).catch(() => {
          showToast(`Email: ${email}`);
        });
      } else {
        showToast(`Email: ${email}`);
      }
    });
  }

  if (drawerInquiryForm) {
    // Inquiries are delivered by FormSubmit (formsubmit.co) to this inbox.
    // The first submission sends a one-time activation email to the inbox.
    const INQUIRY_EMAIL = 'aldrinabir43@gmail.com';
    const INQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${INQUIRY_EMAIL}`;
    const submitBtn = document.getElementById('drawerSubmitBtn');
    const submitLabel = document.getElementById('drawerSubmitLabel');
    let sending = false;

    function openMailFallback(subjectText, bodyText) {
      window.location.href = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
    }

    drawerInquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (sending) return;

      // Bots fill the hidden field; silently pretend success
      const honey = document.getElementById('inquiryHoney');
      if (honey && honey.value) {
        closeContactDrawer();
        drawerInquiryForm.reset();
        return;
      }

      const name = document.getElementById('inquiryName')?.value.trim() || '';
      const contact = document.getElementById('inquiryContact')?.value.trim() || '';
      const budget = document.getElementById('inquiryBudget')?.value || '';
      const brief = document.getElementById('inquiryBrief')?.value.trim() || '';
      const services = Array.from(document.querySelectorAll('input[name="services"]:checked'))
        .map(cb => cb.value)
        .join(', ') || 'Not specified';

      const subjectText = `Project Inquiry from ${name} (${services})`;
      const bodyText = `Name: ${name}\nContact: ${contact}\nServices: ${services}\nEstimated Budget: ${budget}\n\nProject Brief:\n${brief}`;

      const payload = {
        _subject: subjectText,
        _template: 'table',
        _captcha: 'false',
        'Name / Organization': name,
        'Email or WhatsApp': contact,
        'Services': services,
        'Estimated Budget': budget,
        'Project Brief & Timeline': brief || '(none)'
      };
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) payload._replyto = contact;

      sending = true;
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Sending…';

      let delivered = false;
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);
        const res = await fetch(INQUIRY_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timer);
        const data = await res.json().catch(() => ({}));
        delivered = res.ok && (data.success === true || data.success === 'true');
      } catch (err) {
        delivered = false;
      }

      sending = false;
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Send Project Inquiry';

      if (delivered) {
        showToast(`Thanks${name ? ', ' + name.split(' ')[0] : ''}! Your inquiry was sent. Aldrin will get back to you soon.`, 5000);
        closeContactDrawer();
        drawerInquiryForm.reset();
      } else {
        // Never lose an inquiry: fall back to the visitor's email app
        showToast('Couldn\u2019t send automatically. Opening your email app instead…', 4000);
        setTimeout(() => openMailFallback(subjectText, bodyText), 700);
      }
    });
  }


  /* ── 11. 3D Tilt on Location Glass Cards ──────────────────── */
  if (window.innerWidth > 768) {
    document.querySelectorAll('.location-glass-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
      });
    });
  }

  /* ── 14. Interactive Services Focus Wheel (Universal Across All Devices) ── */
  const focusWheel = document.querySelector('[data-focus-wheel]');
  const focusItems = document.querySelectorAll('[data-focus-item]');

  if (focusWheel && focusItems.length > 0) {
    let isHoveringList = false;

    // Optical focus observer: activates focus animation on whichever item is near viewport center
    // Works universally across Desktop, Laptop, Tablet, and Mobile screens
    const focusObserver = new IntersectionObserver((entries) => {
      if (isHoveringList) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          focusItems.forEach(item => item.classList.toggle('is-focused', item === entry.target));
        }
      });
    }, {
      rootMargin: '-25% 0px -25% 0px',
      threshold: 0.15
    });

    focusItems.forEach(item => focusObserver.observe(item));

    // Ensure initial focused item is active immediately
    if (!document.querySelector('.service-focus-item.is-focused')) {
      focusItems[0].classList.add('is-focused');
    }

    // Pointer hover overrides scroll center on pointer devices
    focusWheel.addEventListener('mouseenter', () => {
      isHoveringList = true;
    });

    focusWheel.addEventListener('mouseleave', () => {
      isHoveringList = false;
    });

    // Touch, mouseenter, and focusin listeners for instant responsive focus on all devices
    focusItems.forEach((item) => {
      const activateFocus = () => {
        focusItems.forEach(other => other.classList.remove('is-focused'));
        item.classList.add('is-focused');
      };

      item.addEventListener('mouseenter', activateFocus);
      item.addEventListener('touchstart', activateFocus, { passive: true });
      item.addEventListener('focusin', activateFocus);
    });
  }


  /* ── 15. Service Detail Slide-Over Drawer Modal ────────────── */
  const serviceData = {
    production: {
      title: 'Talking Head Videos & Product Videography',
      summary: 'I shoot and edit talking head videos and high-impact product showcases for brands, businesses, and creators. I help you deliver your message clearly on camera and bring your products to life with striking hero shots, detailed close-ups, and footage that shows how they work.',
      includedTitle: 'What’s included',
      checklist: [
        'Talking head filming with professional lighting, clear audio, and on-camera direction',
        'Product showcase filming with styled hero shots, detail close-ups, and in-use demonstrations',
        'Video editing with purposeful pacing, colour correction, and audio cleanup',
        'Captions for spoken content and on-screen text to highlight key product features',
        'Widescreen and vertical edits for YouTube, websites, and social media'
      ],
      outcome: 'Ready-to-publish talking head videos and product showcases, delivered in the formats you need for your website, online store, and social channels.',
      ctaLabel: 'Start a Video Project',
      checkboxValue: 'Video Production'
    },
    editing: {
      eyebrow: 'POST-PRODUCTION & STORYTELLING',
      title: 'Post-Production, Storytelling & Creative Video Editing',
      summary: 'We transform raw footage into viral-ready short-form reels, high-converting social ads, and compelling long-form YouTube episodes optimized for algorithmic watch time.',
      checklist: [
        'Dynamic pacing, narrative rhythm & hook-first structuring',
        'Custom Foley sound design, risers, whooshes & music mixing',
        'Kinetic typography, animated subtitles & motion graphics',
        'Cinematic color grading & contrast curve balancing',
        'Platform-optimized exports in 9:16, 16:9, and 1:1 ratios'
      ],
      outcome: 'Ready-to-publish videos edited to grab attention of audience, keep viewers watching, and give them a clear reason to take the next step.',
      checkboxValue: 'Video Editing'
    },
    content: {
      eyebrow: 'VISUAL DESIGN & CONVERSION',
      title: 'Visual Design Static Creatives & High-CTR Ads',
      summary: 'Eye-catching static visual assets designed specifically for Instagram feeds, LinkedIn thought leadership, and Meta paid advertising campaigns.',
      checklist: [
        'Multi-slide educational and narrative Instagram carousels',
        'High-CTR Meta ad banners & promotional graphics',
        'YouTube thumbnails engineered for maximum click-through rates',
        'Brand-consistent typography, color hierarchy & spatial layouts',
        'Ready-to-post export packs formatted with captions & tags'
      ],
      outcome: 'A continuous feed of visual creatives that builds authority, drives organic engagement, and lowers your cost per click.',
      checkboxValue: 'Static Content Design'
    },
    branding: {
      eyebrow: 'BRAND IDENTITY & SYSTEMS',
      title: 'Brand Identity Systems & Visual Guidelines',
      summary: 'We build memorable brand identities from scratch or overhaul outdated visual languages to ensure consistency across every physical and digital touchpoint.',
      checklist: [
        'Primary, secondary, and responsive favicon logo suites',
        'Color palette systems with high-contrast accessibility curves',
        'Typography pairing rules and spatial hierarchy scales',
        'Social media avatars, banners, and digital asset templates',
        'Comprehensive Brand Book that your team can actually execute'
      ],
      outcome: 'A distinct, unmistakable identity that your market instantly recognizes before reading your name.',
      checkboxValue: 'Brand Identity'
    },
    ai: {
      title: 'AI Video Generation & Editing',
      summary: 'I use Opus, Kling, H3, MiniMax, and Seedance to generate original footage and edit it into videos for brands, businesses, and creators. From product showcases to short-form promos, I can build a video from your brief or blend AI-generated shots with footage you\u2019ve already filmed.',
      checklist: [
        'Visual concepts and shot planning based on your brief',
        'AI-generated product scenes, backgrounds, and supporting footage',
        'Editing that blends generated shots with existing footage',
        'Colour matching, sound design, captions, and on-screen text',
        'Widescreen and vertical versions for your chosen platforms'
      ],
      outcome: 'Ready-to-publish videos with custom visuals, consistent styling, and editing that keeps the focus on your product or message.',
      checkboxValue: 'AI Content Design'
    },
    printables: {
      eyebrow: 'PACKAGING & MERCHANDISE',
      title: 'Printables, Apparel & Packaging Design',
      summary: 'Vector-exact print production with precision bleeds, spot colors, and vector scalability for luxury packaging, apparel drops, and event stationery.',
      checklist: [
        'Apparel graphics, typography tees & merchandise mockups',
        'Business collateral, luxury menu cards & editorial brochures',
        'Product packaging boxes, die-cut labels & unboxing inserts',
        'Pre-press verified CMYK vector files ready for commercial printing',
        'Material finish consultations (emboss, foil stamp, matte/gloss)'
      ],
      outcome: 'Tactile, premium brand materials that look just as immaculate in your hands as they do on digital screens.',
      checkboxValue: 'Printables & Merch'
    }
  };

  const serviceDrawerOverlay = document.getElementById('serviceDrawerOverlay');
  const serviceDrawerClose = document.getElementById('serviceDrawerClose');
  const serviceDrawerEyebrow = document.getElementById('serviceDrawerEyebrow');
  const serviceDrawerTitle = document.getElementById('serviceDrawerTitle');
  const serviceDrawerSummary = document.getElementById('serviceDrawerSummary');
  const serviceDrawerChecklist = document.getElementById('serviceDrawerChecklist');
  const serviceDrawerOutcome = document.getElementById('serviceDrawerOutcome');
  const serviceDrawerCtaBtn = document.getElementById('serviceDrawerCtaBtn');
  const serviceDrawerCtaLabel = document.getElementById('serviceDrawerCtaLabel');
  const serviceDrawerIncludedTitle = document.getElementById('serviceDrawerIncludedTitle');
  const serviceDrawerOutcomeTitle = document.getElementById('serviceDrawerOutcomeTitle');

  let currentActiveServiceId = null;

  function openServiceDrawer(serviceId) {
    const data = serviceData[serviceId];
    if (!data || !serviceDrawerOverlay) return;
    if (typeof audioFx !== 'undefined') audioFx.playDrawerOpen();

    currentActiveServiceId = serviceId;
    if (serviceDrawerEyebrow) serviceDrawerEyebrow.textContent = data.eyebrow;
    if (serviceDrawerTitle) serviceDrawerTitle.textContent = data.title;
    if (serviceDrawerSummary) serviceDrawerSummary.textContent = data.summary;
    if (serviceDrawerOutcome) serviceDrawerOutcome.textContent = data.outcome;
    if (serviceDrawerCtaLabel) serviceDrawerCtaLabel.textContent = data.ctaLabel || `Start a Project with ${data.checkboxValue}`;
    // Optional per-service section headings (others keep the defaults)
    if (serviceDrawerIncludedTitle) serviceDrawerIncludedTitle.textContent = data.includedTitle || "WHAT'S INCLUDED";
    if (serviceDrawerOutcomeTitle) serviceDrawerOutcomeTitle.textContent = data.outcomeTitle || 'What you\u2019ll receive';

    if (serviceDrawerChecklist) {
      serviceDrawerChecklist.innerHTML = '';
      data.checklist.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="drawer-bullet-dot"></span><span>${item}</span>`;
        serviceDrawerChecklist.appendChild(li);
      });
    }

    if (lenis) lenis.stop();
    serviceDrawerOverlay.classList.add('is-active');
    serviceDrawerOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeServiceDrawer() {
    if (!serviceDrawerOverlay) return;
    if (lenis) lenis.start();
    serviceDrawerOverlay.classList.remove('is-active');
    serviceDrawerOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    currentActiveServiceId = null;
  }

  // Bind clicks on service cards
  document.querySelectorAll('.service-focus-item').forEach(item => {
    const btn = item.querySelector('.service-card');
    const serviceId = item.getAttribute('data-service-id');
    if (btn && serviceId) {
      btn.addEventListener('click', () => {
        openServiceDrawer(serviceId);
      });
    }
  });

  if (serviceDrawerClose) {
    serviceDrawerClose.addEventListener('click', closeServiceDrawer);
  }

  if (serviceDrawerOverlay) {
    serviceDrawerOverlay.addEventListener('click', (e) => {
      if (e.target === serviceDrawerOverlay) {
        closeServiceDrawer();
      }
    });
  }

  // Escape key to dismiss drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && serviceDrawerOverlay?.classList.contains('is-active')) {
      closeServiceDrawer();
    }
  });

  // CTA inside service drawer -> opens Contact Drawer with this service checked!
  if (serviceDrawerCtaBtn) {
    serviceDrawerCtaBtn.addEventListener('click', () => {
      const activeData = currentActiveServiceId ? serviceData[currentActiveServiceId] : null;
      closeServiceDrawer();

      // Check corresponding checkbox in the inquiry drawer
      if (activeData) {
        document.querySelectorAll('input[name="services"]').forEach(cb => {
          cb.checked = (cb.value === activeData.checkboxValue);
        });
      }

      // Open contact inquiry drawer
      openContactDrawer();
    });
  }


  /* ── 16. Scroll-Expanding Cinematic Showreel (Design Monks Style) ── */
  const reelVideo = document.getElementById('studioShowreelVideo');
  const reelCenterPlayBtn = document.getElementById('reelCenterPlayBtn');
  const reelPlaySvg = document.getElementById('reelPlaySvg');
  const reelPauseSvg = document.getElementById('reelPauseSvg');
  const reelSoundToggleBtn = document.getElementById('reelSoundToggleBtn');
  const reelSoundOnSvg = document.getElementById('reelSoundOnSvg');
  const reelSoundOffSvg = document.getElementById('reelSoundOffSvg');
  const reelSoundLabel = document.getElementById('reelSoundLabel');
  const reelAudioBars = document.getElementById('reelAudioBars');

  // Play/Pause Controller for Reel
  if (reelVideo && reelCenterPlayBtn) {
    function toggleReelPlay() {
      if (reelVideo.paused) {
        reelVideo.play().then(() => {
          if (reelPlaySvg) reelPlaySvg.style.display = 'none';
          if (reelPauseSvg) reelPauseSvg.style.display = 'block';
        }).catch(() => {});
      } else {
        reelVideo.pause();
        if (reelPlaySvg) reelPlaySvg.style.display = 'block';
        if (reelPauseSvg) reelPauseSvg.style.display = 'none';
      }
    }

    reelCenterPlayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleReelPlay();
    });

    reelExpandingContainer?.addEventListener('click', (e) => {
      if (!e.target.closest('#reelSoundToggleBtn') && !e.target.closest('#reelCenterPlayBtn')) {
        toggleReelPlay();
      }
    });

    reelVideo.addEventListener('play', () => {
      reelExpandingContainer?.classList.add('is-playing');
      if (reelPlaySvg) reelPlaySvg.style.display = 'none';
      if (reelPauseSvg) reelPauseSvg.style.display = 'block';
    });

    reelVideo.addEventListener('pause', () => {
      reelExpandingContainer?.classList.remove('is-playing');
      if (reelPlaySvg) reelPlaySvg.style.display = 'block';
      if (reelPauseSvg) reelPauseSvg.style.display = 'none';
    });

    if (!reelVideo.paused) {
      reelExpandingContainer?.classList.add('is-playing');
    }
  }

  // Sound Toggle Controller
  if (reelVideo && reelSoundToggleBtn) {
    reelSoundToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      reelVideo.muted = !reelVideo.muted;
      if (reelVideo.muted) {
        if (reelSoundOnSvg) reelSoundOnSvg.style.display = 'none';
        if (reelSoundOffSvg) reelSoundOffSvg.style.display = 'block';
        if (reelSoundLabel) reelSoundLabel.textContent = 'UNMUTE SOUND';
        if (reelAudioBars) reelAudioBars.classList.remove('is-playing');
        showToast('Showreel audio muted');
      } else {
        if (reelSoundOnSvg) reelSoundOnSvg.style.display = 'block';
        if (reelSoundOffSvg) reelSoundOffSvg.style.display = 'none';
        if (reelSoundLabel) reelSoundLabel.textContent = 'MUTE SOUND';
        if (reelAudioBars) reelAudioBars.classList.add('is-playing');
        showToast('Showreel audio enabled 🔊');
      }
    });
  }


  /* ── 17. Bento Grid Interactive Plans & Scope Switcher ─────── */
  const planPills = document.querySelectorAll('.plan-pill');
  planPills.forEach(pill => {
    pill.addEventListener('click', () => {
      planPills.forEach(p => {
        p.classList.remove('is-active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('is-active');
      pill.setAttribute('aria-selected', 'true');
      
      const plan = pill.getAttribute('data-plan');
      if (plan === 'project') {
        showToast('Selected: Per Project Milestone Scope');
      } else if (plan === 'monthly') {
        showToast('Selected: Monthly Dedicated Retainer');
      } else if (plan === 'sprint') {
        showToast('Selected: 2-Week High-Impact Creative Sprint');
      }
    });
  });

  /* ── 18. BizChemists 3D Coverflow Carousel (1:1 Real-Time Glide) ── */
  function initProjectsCoverflow() {
    const stage = document.getElementById('workStage');
    if (!stage) return;

    const slides = Array.from(stage.querySelectorAll('.work-slide'));
    if (!slides.length) return;

    const prevBtn = document.getElementById('coverflowPrevBtn');
    const nextBtn = document.getElementById('coverflowNextBtn');
    const counterEl = document.getElementById('projectCounter');
    const counterCurr = counterEl ? counterEl.querySelector('.counter-curr') : null;
    const counterTotal = counterEl ? counterEl.querySelector('.counter-total') : null;

    const _r = slides.length; // 6
    let activeIndex = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartTime = 0;
    let currentDragOffset = 0;
    let stageInView = false;

    if (counterTotal) {
      counterTotal.textContent = String(_r).padStart(2, '0');
    }

    const gk = (idx, curr) => ((idx - curr) % _r + _r + Math.floor(_r / 2)) % _r - Math.floor(_r / 2);

    function renderSlidePositions(dragFraction = 0, isDirect = false) {
      slides.forEach((slide, idx) => {
        const baseC = gk(idx, activeIndex);
        const c = baseC + dragFraction;
        const f = Math.abs(c);
        const isCentre = Math.abs(c) < 0.35;

        if (isDirect) {
          slide.style.transition = 'none';
        } else {
          slide.style.transition = 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
        }

        if (f > 2.5) {
          slide.style.transform = `translateX(calc(-50% + ${c * 58}%)) rotateY(${c * -26}deg) scale(0.6)`;
          slide.style.opacity = '0';
          slide.style.zIndex = '0';
          slide.style.pointerEvents = 'none';
          slide.classList.remove('is-centre');
          slide.removeAttribute('aria-current');
          slide.setAttribute('tabindex', '-1');
          slide.setAttribute('aria-hidden', 'true');
          const vid = slide.querySelector('video');
          if (vid && !vid.paused) vid.pause();
          return;
        }

        slide.style.transform = `translateX(calc(-50% + ${c * 58}%)) rotateY(${c * -26}deg) scale(${Math.max(0.65, 1 - f * 0.13)})`;
        slide.style.opacity = String(Math.max(0, 1 - f * 0.42));
        slide.style.zIndex = String(Math.round(10 - f));
        slide.style.pointerEvents = f > 1.2 ? 'none' : 'auto';
        slide.setAttribute('tabindex', isCentre ? '0' : '-1');
        slide.setAttribute('aria-hidden', String(!isCentre));

        const vid = slide.querySelector('video');
        if (isCentre) {
          slide.classList.add('is-centre');
          slide.setAttribute('aria-current', 'true');
          if (vid && !isDirect && vid.paused && stageInView) {
            vid.play().catch(() => {});
          }
        } else {
          slide.classList.remove('is-centre');
          slide.classList.remove('is-unmuted');
          slide.removeAttribute('aria-current');
          if (vid) {
            vid.muted = true;
            if (!vid.paused) vid.pause();
          }
          const badgeText = slide.querySelector('.work-sound-label');
          if (badgeText) badgeText.textContent = 'TAP FOR SOUND';
        }
      });

      if (counterCurr) {
        counterCurr.textContent = String(activeIndex + 1).padStart(2, '0');
      }
    }

    const step = (direction) => {
      activeIndex = (activeIndex + direction + _r) % _r;
      renderSlidePositions(0, false);
    };

    if (nextBtn) nextBtn.addEventListener('click', () => step(1));
    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));

    slides.forEach((slide, idx) => {
      slide.addEventListener('click', (e) => {
        if (Math.abs(currentDragOffset) > 10) {
          e.preventDefault();
          return;
        }
        const c = gk(idx, activeIndex);
        if (c !== 0) {
          e.preventDefault();
          step(c > 0 ? 1 : -1);
        } else {
          e.preventDefault();
          const studyLink = e.target.closest('.work-details-link');
          if (studyLink) {
            openProjectDrawer(idx);
            return;
          }

          // Tap for Sound on center video
          const vid = slide.querySelector('video');
          if (vid) {
            if (typeof audioFx !== 'undefined') audioFx.playClick();
            vid.muted = !vid.muted;
            const badgeText = slide.querySelector('.work-sound-label');
            if (!vid.muted) {
              slide.classList.add('is-unmuted');
              if (badgeText) badgeText.textContent = 'SOUND ON';
              if (vid.paused) vid.play().catch(() => {});
            } else {
              slide.classList.remove('is-unmuted');
              if (badgeText) badgeText.textContent = 'TAP FOR SOUND';
            }
          }
        }
      });
    });

    // Real-Time 1:1 Pointer Tracking Physics
    const handlePointerDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartTime = performance.now();
      currentDragOffset = 0;
      stage.classList.add('is-dragging');
      renderSlidePositions(0, true);
    };

    const handlePointerMove = (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - dragStartX;
      currentDragOffset = deltaX;
      const stageWidth = stage.offsetWidth || 800;
      const dragFraction = (deltaX / (stageWidth * 0.48));
      renderSlidePositions(dragFraction, true);
    };

    const handlePointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      stage.classList.remove('is-dragging');

      const deltaX = e.clientX - dragStartX;
      const deltaTime = performance.now() - dragStartTime;
      const velocity = Math.abs(deltaX) / Math.max(1, deltaTime);

      if (Math.abs(deltaX) > 45 || velocity > 0.3) {
        step(deltaX < 0 ? 1 : -1);
      } else {
        step(0);
      }
      setTimeout(() => { currentDragOffset = 0; }, 50);
    };

    stage.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    // Keyboard accessibility
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        step(-1);
      }
    });

    // Category Filter Pills Integration
    const filterBtns = document.querySelectorAll('.project-filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach(b => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');

        if (filter === 'all') {
          showToast(`Showing all ${slides.length} production reels`);
          return;
        }

        // Find first slide matching category
        const targetIdx = slides.findIndex(s => {
          const cat = s.getAttribute('data-category') || '';
          return cat.includes(filter);
        });

        if (targetIdx !== -1) {
          activeIndex = targetIdx;
          renderSlidePositions(0, false);
          showToast(`Filtered: ${btn.querySelector('span')?.textContent || filter}`);
        }
      });
    });

    // Initial render
    renderSlidePositions(0, false);

    // Only download/play the centre video while the carousel is on screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          stageInView = entry.isIntersecting;
          const centreVid = stage.querySelector('.work-slide.is-centre video');
          if (!centreVid) return;
          if (stageInView) {
            if (centreVid.paused) centreVid.play().catch(() => {});
          } else if (!centreVid.paused) {
            centreVid.pause();
          }
        });
      }, { threshold: 0.15 }).observe(stage);
    } else {
      stageInView = true;
      renderSlidePositions(0, false);
    }
  }

  initProjectsCoverflow();

  /* ── 18b. Slide 5 AI Video Player Controller ───────────────── */
  const aiFeaturedVideo = document.getElementById('aiFeaturedVideo');
  const aiPlayerMockup = document.getElementById('aiPlayerMockup');
  const aiPlayToggleBtn = document.getElementById('aiPlayToggleBtn');
  const aiSoundToggleBtn = document.getElementById('aiSoundToggleBtn');
  const aiSoundBtnText = document.getElementById('aiSoundBtnText');
  const aiTimelineFill = document.getElementById('aiTimelineFill');
  const aiTimeText = document.getElementById('aiTimeText');

  if (aiFeaturedVideo) {
    const aiIconPlay = aiPlayToggleBtn ? aiPlayToggleBtn.querySelector('.ai-icon-play') : null;
    const aiIconPause = aiPlayToggleBtn ? aiPlayToggleBtn.querySelector('.ai-icon-pause') : null;

    function toggleAiVideoPlay(e) {
      if (e) e.stopPropagation();
      if (aiFeaturedVideo.paused) {
        aiFeaturedVideo.play().then(() => {
          aiPlayerMockup?.classList.remove('is-paused');
          if (aiIconPlay) aiIconPlay.style.display = 'none';
          if (aiIconPause) aiIconPause.style.display = 'block';
        }).catch(() => {});
      } else {
        aiFeaturedVideo.pause();
        aiPlayerMockup?.classList.add('is-paused');
        if (aiIconPlay) aiIconPlay.style.display = 'block';
        if (aiIconPause) aiIconPause.style.display = 'none';
      }
    }

    aiPlayToggleBtn?.addEventListener('click', toggleAiVideoPlay);
    aiPlayerMockup?.addEventListener('click', (e) => {
      if (e.target.closest('#aiSoundToggleBtn') || e.target.closest('#aiPlayToggleBtn')) return;
      toggleAiVideoPlay();
    });

    aiSoundToggleBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      aiFeaturedVideo.muted = !aiFeaturedVideo.muted;
      if (aiSoundBtnText) {
        aiSoundBtnText.textContent = aiFeaturedVideo.muted ? '🔇 UNMUTE AI REEL' : '🔊 SOUND ON';
      }
      if (aiFeaturedVideo.paused && !aiFeaturedVideo.muted) {
        aiFeaturedVideo.play().catch(() => {});
      }
    });

    aiFeaturedVideo.addEventListener('timeupdate', () => {
      const cur = aiFeaturedVideo.currentTime || 0;
      const dur = aiFeaturedVideo.duration || 53.7;
      if (aiTimelineFill && dur > 0) {
        aiTimelineFill.style.width = `${(cur / dur) * 100}%`;
      }
      if (aiTimeText) {
        const formatSec = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
        aiTimeText.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;
      }
    });
  }

  /* ── 19. Project Case Study Slide-Over Drawer with Cinema Player (10 Reels) ── */
  const projectCaseStudies = [
    {
      idx: 0,
      title: "Creator Studio Reel",
      category: "Talking-Head & Visual Hooks",
      eyebrow: "CENTER FEATURED CANVA REEL",
      tagline: "High-retention creator studio talking-head edit featuring dynamic kinetic captions, zoom cuts, and spatial sound design.",
      image: "assets/proj_1_creator_poster.jpg",
      video: "assets/proj_1_creator.mp4",
      sensor: "Sony FX3 · 4K 10-bit 4:2:2 · S-Cinetone",
      palette: [
        { hex: '#090D16', name: 'Studio Shadow' },
        { hex: '#1E293B', name: 'Slate Keylight' },
        { hex: '#00F2FE', name: 'Hook Cyan' },
        { hex: '#F59E0B', name: 'Warm Practical' },
        { hex: '#FFFFFF', name: 'Caption White' }
      ],
      metrics: [
        { val: "25s", lbl: "Tightly Paced Cut" },
        { val: "88%", lbl: "3-Sec Hook Retention" },
        { val: "1080x1920", lbl: "Vertical Master" }
      ],
      description: "Featured at the center of the portfolio showcase, this creator talking-head reel demonstrates how intentional pacing, micro-zoom punch-ins, and bold kinetic captions transform a studio recording into a scroll-stopping social asset.",
      tags: ["Premiere Pro", "After Effects", "Kinetic Captions", "Sound Design & Risers", "Studio Color Grade"]
    },
    {
      idx: 1,
      title: "Artisan Iced Latte",
      category: "Commercial Product Shoot",
      eyebrow: "BEVERAGE CINEMATOGRAPHY & EDIT",
      tagline: "Sensory commercial beverage shoot pairing slow-motion espresso pours, fresh citrus garnishes, and rhythmic sound foley.",
      image: "assets/proj_2_coffee_poster.jpg",
      video: "assets/proj_2_coffee.mp4",
      sensor: "Sony A7S III · 4K 120fps High Frame Rate",
      palette: [
        { hex: '#1C110A', name: 'Roasted Espresso' },
        { hex: '#78350F', name: 'Amber Crema' },
        { hex: '#F97316', name: 'Citrus Zest' },
        { hex: '#FDE68A', name: 'Cold Foam' },
        { hex: '#FFFBEB', name: 'Ice Highlight' }
      ],
      metrics: [
        { val: "51s", lbl: "Full Commercial Cut" },
        { val: "120fps", lbl: "Slow-Motion Pour" },
        { val: "100%", lbl: "Tactile Foley Mix" }
      ],
      description: "Filmed on location with macro lens optics and high-speed frame rates, this specialty coffee commercial captures every ice clink, citrus slice, and espresso swirl with rich warm color grading and appetite-inducing sound design.",
      tags: ["Commercial Shoot", "120fps Speed Ramps", "Foley Audio Stems", "DaVinci Resolve Grade", "Hospitality Reel"]
    },
    {
      idx: 2,
      title: "Raw vs. After Edit",
      category: "Before & After Post-Production",
      eyebrow: "RAW FOOTAGE TO FINAL MASTER",
      tagline: "Side-by-side transformation proving how raw camera footage becomes an authoritative, high-engagement educational reel.",
      image: "assets/proj_3_raw_edit_poster.jpg",
      video: "assets/proj_3_raw_edit.mp4",
      sensor: "Sony FX30 · S-Log3 to Rec.709 Master LUT",
      palette: [
        { hex: '#0F172A', name: 'Deep Navy' },
        { hex: '#0284C7', name: 'Academic Blue' },
        { hex: '#EAB308', name: 'Highlight Gold' },
        { hex: '#22C55E', name: 'After Badge' },
        { hex: '#F8FAFC', name: 'Clean Studio' }
      ],
      metrics: [
        { val: "27s", lbl: "Before/After Showcase" },
        { val: "+310%", lbl: "Watch Time Lift" },
        { val: "4K", lbl: "Color & Audio Polish" }
      ],
      description: "Raw camera footage is only the starting point. This breakdown compares ungraded, static talking-head footage directly against the final edited master — complete with background cleanup, color correction, animated callouts, and vocal EQ.",
      tags: ["Before & After", "Vocal EQ & Mastering", "Motion Callouts", "Color Transformation", "Retention Editing"]
    },
    {
      idx: 3,
      title: "KMF Global Education",
      category: "Brand Campaign & Motion",
      eyebrow: "INTERNATIONAL EDUCATION CAMPAIGN",
      tagline: "High-conversion promotional reel engineered for KMF Global Education Ltd. to drive student consultations and visa inquiries.",
      image: "assets/proj_4_kmf_poster.jpg",
      video: "assets/proj_4_kmf.mp4",
      sensor: "Cinema 4K · Brand Motion Graphics Pipeline",
      palette: [
        { hex: '#081226', name: 'KMF Oxford Blue' },
        { hex: '#1D4ED8', name: 'Global Royal' },
        { hex: '#DC2626', name: 'Action Crimson' },
        { hex: '#38BDF8', name: 'Sky Accent' },
        { hex: '#FFFFFF', name: 'Crisp White' }
      ],
      metrics: [
        { val: "35s", lbl: "Promotional Reel" },
        { val: "High CTR", lbl: "Paid Ad Creative" },
        { val: "9:16", lbl: "Meta & TikTok Ready" }
      ],
      description: "Created for KMF Global Education Ltd., this promotional video combines presenter delivery with branded motion graphics, country pathway callouts, and clear calls-to-action tailored for prospective international students.",
      tags: ["KMF Global Education", "Paid Ad Creative", "Brand Motion Graphics", "Lower Thirds", "Conversion CTA"]
    },
    {
      idx: 4,
      title: "Sartorial Menswear",
      category: "Fashion Commercial & Grade",
      eyebrow: "MENSWEAR EDITORIAL PRODUCTION",
      tagline: "Cinematic menswear commercial walk blending tailored suiting, natural urban daylight, and filmic color grading.",
      image: "assets/proj_5_suit_poster.jpg",
      video: "assets/proj_5_suit.mp4",
      sensor: "Sony FX3 · 35mm Prime Gimbal Tracking",
      palette: [
        { hex: '#141413', name: 'Espresso Wool' },
        { hex: '#44403C', name: 'Warm Charcoal' },
        { hex: '#A8A29E', name: 'Stone Pavement' },
        { hex: '#D6D3D1', name: 'Linen Shirt' },
        { hex: '#F5F5F4', name: 'Daylight Key' }
      ],
      metrics: [
        { val: "15s", lbl: "Fashion Spot" },
        { val: "60fps", lbl: "Gimbal Tracking" },
        { val: "235:1", lbl: "Film Emulation Grade" }
      ],
      description: "A sleek fashion lookbook reel capturing movement, fabric drape, and confidence. Smooth gimbal tracking and seamless speed-ramped transitions highlight the bespoke tailoring.",
      tags: ["Fashion Cinematography", "Gimbal Direction", "Film Print Emulation", "Speed Ramping", "Luxury Lookbook"]
    },
    {
      idx: 5,
      title: "AI Search Interface",
      category: "UI Motion & Kinetic Design",
      eyebrow: "SAAS & UI MOTION GRAPHICS",
      tagline: "Sleek dark-mode UI animation showcasing conversational AI prompts, glassmorphic cards, and fluid cursor choreography.",
      image: "assets/proj_6_ai_ui_poster.jpg",
      video: "assets/proj_6_ai_ui.mp4",
      sensor: "After Effects 60fps Vector Raster Engine",
      palette: [
        { hex: '#050507', name: 'OLED Pitch' },
        { hex: '#18181B', name: 'Surface Glass' },
        { hex: '#00F2FE', name: 'Prompt Cyan' },
        { hex: '#A855F7', name: 'Neural Violet' },
        { hex: '#FAFAFA', name: 'UI Typography' }
      ],
      metrics: [
        { val: "15s", lbl: "UI Motion Loop" },
        { val: "60fps", lbl: "Vector Smoothness" },
        { val: "100%", lbl: "Custom After Effects" }
      ],
      description: "Designed for digital product launches and brand identity showcases, this UI motion reel brings software interfaces to life using custom cubic-bezier motion curves, tactile typing sound effects, and depth-of-field camera pans.",
      tags: ["After Effects", "UI/UX Animation", "60fps Motion", "Tactile UI SFX", "Product Teaser"]
    },
    {
      idx: 6,
      title: "Time & Value Motion",
      category: "Kinetic Typography & VFX",
      eyebrow: "3D MOTION GRAPHICS & COMPOSITING",
      tagline: "Visual metaphor reel using 3D clocks, hourglasses, and kinetic typography to illustrate time investment and audience attention.",
      image: "assets/proj_7_spend_on_poster.jpg",
      video: "assets/proj_7_spend_on.mp4",
      sensor: "After Effects 3D Camera & Compositing Suite",
      palette: [
        { hex: '#07090E', name: 'Void Black' },
        { hex: '#1E293B', name: 'Clockwork Slate' },
        { hex: '#38BDF8', name: 'Chrono Cyan' },
        { hex: '#FACC15', name: 'Sand Gold' },
        { hex: '#FFFFFF', name: 'Kinetic Type' }
      ],
      metrics: [
        { val: "33s", lbl: "Motion Essay" },
        { val: "3D", lbl: "Camera Space Rig" },
        { val: "92%", lbl: "Average Watch Time" }
      ],
      description: "When abstract concepts need visual impact, custom motion graphics bridge the gap. This piece layers 3D depth, animated timepieces, and synchronized kinetic typography to keep viewers locked in from frame one.",
      tags: ["3D Camera Tracker", "Kinetic Typography", "Visual Metaphors", "Sound Riser Stems", "After Effects"]
    },
    {
      idx: 7,
      title: "Migraine Treatment Explainer",
      category: "Medical Talking-Head",
      eyebrow: "HEALTHCARE & EXPERT AUTHORITY",
      tagline: "71-second doctor explainer on Botox treatment for chronic migraine, edited for clarity with bilingual Bangla and English captions.",
      image: "assets/proj_10_migraine_poster.jpg",
      video: "assets/proj_10_migraine.mp4",
      sensor: "Vertical 9:16 · Clinic Interior Lighting · Natural Skin Tones",
      palette: [
        { hex: '#43363F', name: 'Clinic Chair Brown' },
        { hex: '#C6CAD3', name: 'Soft Wall Grey' },
        { hex: '#D1D8EA', name: 'Window Daylight' },
        { hex: '#9FF5EE', name: 'Caption Mint' },
        { hex: '#FFFFFF', name: 'Lab Coat White' }
      ],
      metrics: [
        { val: "71s", lbl: "Expert Explainer" },
        { val: "Bangla + EN", lbl: "Bilingual Captions" },
        { val: "3D", lbl: "Medical Visual Inserts" }
      ],
      description: "Medical topics only land when viewers can follow every point. The edit pairs the doctor's explanation with word-timed bilingual captions and animated medical visuals, like the brain insert, so a complex treatment stays easy to understand.",
      tags: ["Healthcare Content", "Bilingual Captions", "Medical Visual Inserts", "Talking-Head Edit", "Expert Positioning"]
    },
    {
      idx: 8,
      title: "Skincare Specialist",
      category: "Dermatology Talking-Head",
      eyebrow: "DERMATOLOGY & SKINCARE EDUCATION",
      tagline: "106-second dermatology explainer covering sunblock and PRF treatment, built around punchy keyword captions and B-roll cutaways.",
      image: "assets/proj_11_skincare_poster.jpg",
      video: "assets/proj_11_skincare.mp4",
      sensor: "Vertical 9:16 · Multi-Location Clinic Setups",
      palette: [
        { hex: '#686071', name: 'Muted Plum Shadow' },
        { hex: '#B6A5BA', name: 'Soft Mauve' },
        { hex: '#E5F2FC', name: 'Clean Highlight' },
        { hex: '#F0475A', name: 'Keyword Red' },
        { hex: '#FFFFFF', name: 'Lab Coat White' }
      ],
      metrics: [
        { val: "106s", lbl: "Long-Form Reel" },
        { val: "Keyword", lbl: "Highlight Captions" },
        { val: "B-Roll", lbl: "Treatment Cutaways" }
      ],
      description: "A longer educational reel needs variety to hold attention. The edit moves between several clinic setups, cuts to treatment B-roll, and lands key terms like SUNBLOCK and PRF as bold on-screen keywords so the main advice sticks.",
      tags: ["Dermatology", "Keyword Captions", "B-Roll Cutaways", "Multi-Setup Edit", "Patient Education"]
    },
    {
      idx: 9,
      title: "Creator Explainer",
      category: "Kinetic Caption Reel",
      eyebrow: "CREATOR TALKING-HEAD",
      tagline: "24-second creator reel with fast kinetic captions that animate word by word to keep the pace high.",
      image: "assets/proj_12_creator_poster.jpg",
      video: "assets/proj_12_creator.mp4?v=2",
      sensor: "Vertical 9:16 · Studio Desk Setup · Moody Practicals",
      palette: [
        { hex: '#121213', name: 'Studio Black' },
        { hex: '#2C2D2C', name: 'Charcoal Shirt' },
        { hex: '#351A2C', name: 'Magenta Backlight' },
        { hex: '#F5C518', name: 'Hook Caption Yellow' },
        { hex: '#FFFFFF', name: 'Caption White' }
      ],
      metrics: [
        { val: "24s", lbl: "Short-Form Reel" },
        { val: "Word-by-Word", lbl: "Kinetic Captions" },
        { val: "Hook-First", lbl: "Opening Structure" }
      ],
      description: "Short-form creators need the first second to count. The edit opens on a bold hook caption, then keeps momentum with word-by-word kinetic captions and blur reveals timed to the speaker's delivery.",
      tags: ["Creator Content", "Kinetic Captions", "Hook-First Edit", "Short-Form", "Talking-Head"]
    }
  ];

  const projectDrawerOverlay = document.getElementById('projectDrawerOverlay');
  const projectDrawerClose = document.getElementById('projectDrawerClose');
  const projectDrawerImage = document.getElementById('projectDrawerImage');
  const projectDrawerVideo = document.getElementById('projectDrawerVideo');
  const drawerPlayBtn = document.getElementById('drawerPlayBtn');
  const drawerPlayIcon = drawerPlayBtn ? drawerPlayBtn.querySelector('.play-icon') : null;
  const drawerPauseIcon = drawerPlayBtn ? drawerPlayBtn.querySelector('.pause-icon') : null;
  const drawerScrubberTrack = document.getElementById('drawerScrubberTrack');
  const drawerScrubberFill = document.getElementById('drawerScrubberFill');
  const drawerTimecode = document.getElementById('drawerTimecode');
  const drawerSoundBtn = document.getElementById('drawerSoundBtn');
  const drawerSoundOffIcon = drawerSoundBtn ? drawerSoundBtn.querySelector('.sound-off-icon') : null;
  const drawerSoundOnIcon = drawerSoundBtn ? drawerSoundBtn.querySelector('.sound-on-icon') : null;
  const gradeSensorBadge = document.getElementById('gradeSensorBadge');
  const gradePaletteChips = document.getElementById('gradePaletteChips');

  const projectDrawerCategory = document.getElementById('projectDrawerCategory');
  const projectDrawerEyebrow = document.getElementById('projectDrawerEyebrow');
  const projectDrawerTitle = document.getElementById('projectDrawerTitle');
  const projectDrawerTagline = document.getElementById('projectDrawerTagline');
  const projectDrawerMetrics = document.getElementById('projectDrawerMetrics');
  const projectDrawerDescription = document.getElementById('projectDrawerDescription');
  const projectDrawerTags = document.getElementById('projectDrawerTags');
  const projectDrawerInquireBtn = document.getElementById('projectDrawerInquireBtn');

  let currentProjectStudy = null;

  function formatTimecode(seconds) {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateDrawerVideoUi() {
    if (!projectDrawerVideo) return;
    const cur = projectDrawerVideo.currentTime || 0;
    const dur = projectDrawerVideo.duration || 0;
    if (drawerScrubberFill && dur > 0) {
      drawerScrubberFill.style.width = `${(cur / dur) * 100}%`;
    }
    if (drawerTimecode) {
      drawerTimecode.textContent = `${formatTimecode(cur)} / ${formatTimecode(dur)}`;
    }
  }

  function toggleDrawerVideoPlay() {
    if (!projectDrawerVideo) return;
    if (typeof audioFx !== 'undefined') audioFx.playClick();
    if (projectDrawerVideo.paused) {
      projectDrawerVideo.play().then(() => {
        if (drawerPlayIcon) drawerPlayIcon.style.display = 'none';
        if (drawerPauseIcon) drawerPauseIcon.style.display = 'block';
      }).catch(() => {});
    } else {
      projectDrawerVideo.pause();
      if (drawerPlayIcon) drawerPlayIcon.style.display = 'block';
      if (drawerPauseIcon) drawerPauseIcon.style.display = 'none';
    }
  }

  function toggleDrawerVideoSound() {
    if (!projectDrawerVideo) return;
    if (typeof audioFx !== 'undefined') audioFx.playClick();
    projectDrawerVideo.muted = !projectDrawerVideo.muted;
    if (projectDrawerVideo.muted) {
      if (drawerSoundOffIcon) drawerSoundOffIcon.style.display = 'block';
      if (drawerSoundOnIcon) drawerSoundOnIcon.style.display = 'none';
    } else {
      if (drawerSoundOffIcon) drawerSoundOffIcon.style.display = 'none';
      if (drawerSoundOnIcon) drawerSoundOnIcon.style.display = 'block';
    }
  }

  if (drawerPlayBtn) drawerPlayBtn.addEventListener('click', toggleDrawerVideoPlay);
  if (drawerSoundBtn) drawerSoundBtn.addEventListener('click', toggleDrawerVideoSound);

  if (projectDrawerVideo) {
    projectDrawerVideo.addEventListener('timeupdate', updateDrawerVideoUi);
    projectDrawerVideo.addEventListener('loadedmetadata', updateDrawerVideoUi);
    projectDrawerVideo.addEventListener('click', toggleDrawerVideoPlay);
  }

  if (drawerScrubberTrack && projectDrawerVideo) {
    drawerScrubberTrack.addEventListener('click', (e) => {
      const rect = drawerScrubberTrack.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const pct = Math.max(0, Math.min(1, clickX / rect.width));
      if (projectDrawerVideo.duration) {
        projectDrawerVideo.currentTime = pct * projectDrawerVideo.duration;
      }
    });
  }

  function openProjectDrawer(idx) {
    const study = projectCaseStudies[idx] || projectCaseStudies[0];
    if (!study || !projectDrawerOverlay) return;
    currentProjectStudy = study;
    if (typeof audioFx !== 'undefined') audioFx.playDrawerOpen();

    if (projectDrawerImage) {
      projectDrawerImage.src = study.image;
      projectDrawerImage.alt = study.title;
    }

    // Cinema video player setup
    if (projectDrawerVideo && study.video) {
      projectDrawerVideo.src = study.video;
      projectDrawerVideo.style.display = 'block';
      if (projectDrawerImage) projectDrawerImage.style.display = 'none';
      projectDrawerVideo.currentTime = 0;
      projectDrawerVideo.muted = true;
      if (drawerSoundOffIcon) drawerSoundOffIcon.style.display = 'block';
      if (drawerSoundOnIcon) drawerSoundOnIcon.style.display = 'none';
      projectDrawerVideo.play().then(() => {
        if (drawerPlayIcon) drawerPlayIcon.style.display = 'none';
        if (drawerPauseIcon) drawerPauseIcon.style.display = 'block';
      }).catch(() => {
        if (drawerPlayIcon) drawerPlayIcon.style.display = 'block';
        if (drawerPauseIcon) drawerPauseIcon.style.display = 'none';
      });
    } else if (projectDrawerVideo) {
      projectDrawerVideo.style.display = 'none';
      if (projectDrawerImage) projectDrawerImage.style.display = 'block';
    }

    // DaVinci Grade Pipeline Badges and Chips
    if (gradeSensorBadge) {
      gradeSensorBadge.textContent = study.sensor || 'Sony FX6 · S-Log3 / S-Gamut3.Cine · CineEI 800';
    }

    if (gradePaletteChips) {
      gradePaletteChips.innerHTML = '';
      const palette = study.palette || [
        { hex: '#0A0E17', name: 'Obsidian' },
        { hex: '#00F2FE', name: 'Cyan' },
        { hex: '#3B82F6', name: 'Blue' },
        { hex: '#E2E8F0', name: 'White' }
      ];
      palette.forEach(c => {
        const chip = document.createElement('div');
        chip.className = 'palette-chip';
        chip.setAttribute('title', `Click to copy ${c.hex} (${c.name})`);
        chip.innerHTML = `
          <div class="chip-swatch" style="background-color: ${c.hex};"></div>
          <div class="chip-info">
            <span class="chip-hex">${c.hex}</span>
            <span class="chip-label">${c.name}</span>
          </div>
        `;
        chip.addEventListener('click', () => {
          if (typeof audioFx !== 'undefined') audioFx.playClick();
          if (navigator.clipboard) {
            navigator.clipboard.writeText(c.hex).then(() => {
              showToast(`Copied ${c.hex} (${c.name})`);
            });
          }
        });
        gradePaletteChips.appendChild(chip);
      });
    }

    if (projectDrawerCategory) projectDrawerCategory.textContent = study.category;
    if (projectDrawerEyebrow) projectDrawerEyebrow.textContent = study.eyebrow;
    if (projectDrawerTitle) projectDrawerTitle.textContent = study.title;
    if (projectDrawerTagline) projectDrawerTagline.textContent = study.tagline;
    if (projectDrawerDescription) projectDrawerDescription.textContent = study.description;

    if (projectDrawerMetrics) {
      projectDrawerMetrics.innerHTML = '';
      study.metrics.forEach(m => {
        const div = document.createElement('div');
        div.className = 'p-metric-cell';
        div.innerHTML = `<span class="p-metric-val">${m.val}</span><span class="p-metric-lbl">${m.lbl}</span>`;
        projectDrawerMetrics.appendChild(div);
      });
    }

    if (projectDrawerTags) {
      projectDrawerTags.innerHTML = '';
      study.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'p-tag-pill';
        span.textContent = tag;
        projectDrawerTags.appendChild(span);
      });
    }

    if (lenis) lenis.stop();
    projectDrawerOverlay.classList.add('is-active');
    projectDrawerOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeProjectDrawer() {
    if (!projectDrawerOverlay) return;
    if (projectDrawerVideo) {
      projectDrawerVideo.pause();
      projectDrawerVideo.src = '';
    }
    if (lenis) lenis.start();
    projectDrawerOverlay.classList.remove('is-active');
    projectDrawerOverlay.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    currentProjectStudy = null;
  }

  if (projectDrawerClose) projectDrawerClose.addEventListener('click', closeProjectDrawer);

  if (projectDrawerOverlay) {
    projectDrawerOverlay.addEventListener('click', (e) => {
      if (e.target === projectDrawerOverlay) closeProjectDrawer();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectDrawerOverlay?.classList.contains('is-active')) {
      closeProjectDrawer();
    }
  });

  if (projectDrawerInquireBtn) {
    projectDrawerInquireBtn.addEventListener('click', () => {
      const projName = currentProjectStudy ? currentProjectStudy.title : 'Selected Project';
      closeProjectDrawer();
      openContactDrawer();
      const planSelect = document.getElementById('contactProjectPlan');
      if (planSelect) planSelect.value = 'Dedicated Production Retainer';
      const briefText = document.getElementById('inquiryBrief');
      if (briefText && !briefText.value) {
        briefText.value = `Hi Aldrin, I am inquiring about a production similar to "${projName}". We need commercial video editing & creative direction.`;
      }
    });
  }

  // Bind campaign cards to project case study drawer
  const campaignCards = document.querySelectorAll('.campaign-card');
  campaignCards.forEach((card, cIdx) => {
    card.addEventListener('click', () => {
      const targetIdx = (cIdx === 0) ? 1 : (cIdx === 1 ? 4 : (cIdx % 6));
      openProjectDrawer(targetIdx);
    });
  });

  /* ── 21. Fullscreen Mobile Navigation Drawer ─────────────────── */
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const mobileNavBookBtn = document.getElementById('mobileNavBookBtn');

  function openMobileNav() {
    if (!mobileNavOverlay) return;
    mobileNavOverlay.classList.add('is-open');
    mobileNavOverlay.setAttribute('aria-hidden', 'false');
    if (mobileMenuToggle) {
      mobileMenuToggle.classList.add('is-active');
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
    }
    if (lenis) lenis.stop();
    document.body.classList.add('modal-open');
  }

  function closeMobileNav() {
    if (!mobileNavOverlay) return;
    mobileNavOverlay.classList.remove('is-open');
    mobileNavOverlay.setAttribute('aria-hidden', 'true');
    if (mobileMenuToggle) {
      mobileMenuToggle.classList.remove('is-active');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    }
    if (lenis) lenis.start();
    document.body.classList.remove('modal-open');
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      if (mobileNavOverlay?.classList.contains('is-open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMobileNav);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  if (mobileNavBookBtn) {
    mobileNavBookBtn.addEventListener('click', () => {
      closeMobileNav();
      openContactDrawer();
    });
  }



  /* ── 23. NLE Playhead Live SMPTE Timecode HUD ─────────────────── */
  function initHeroNleHud() {
    const heroVid = document.getElementById('heroVideo');
    const timecodeDisplay = document.getElementById('heroTimecodeDisplay');
    if (!heroVid || !timecodeDisplay) return;

    function formatSmpteTimecode(seconds) {
      const s = Math.max(0, seconds || 0);
      const hrs = String(Math.floor(s / 3600)).padStart(2, '0');
      const mins = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const secs = String(Math.floor(s % 60)).padStart(2, '0');
      const frames = String(Math.floor((s % 1) * 23.976)).padStart(2, '0');
      return `${hrs}:${mins}:${secs}:${frames}`;
    }

    heroVid.addEventListener('timeupdate', () => {
      timecodeDisplay.textContent = formatSmpteTimecode(heroVid.currentTime);
    });
  }

  initHeroNleHud();

  /* ── 25. 3D Perspective Card Tilt & Dynamic Specular Sheen ───── */
  function initPerspectiveCardTilt() {
    if (window.innerWidth < 900) return;

    const tiltTargets = document.querySelectorAll('.campaign-card, .service-card-item, .statement-card, .phone-mockup-frame, .flyer-mockup-card, .pillar-card, .step-visual-card, .pricing-card');

    tiltTargets.forEach(card => {
      card.classList.add('tilt-sheen-surface');

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -((y - centerY) / centerY) * 6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  initPerspectiveCardTilt();

  /* ── 27. Smartphone Mockup Playback Controller ───────── */
  function initPhoneMockupController() {
    const phoneFrame = document.getElementById('phoneMockupFrame');
    const phoneVideo = document.getElementById('phoneMockupVideo');
    const phoneTapIndicator = document.getElementById('phoneTapIndicator');
    const phoneLiveText = document.getElementById('phoneLiveText');
    const phonePlayIcon = phoneTapIndicator ? phoneTapIndicator.querySelector('.phone-play-icon') : null;
    const phonePauseIcon = phoneTapIndicator ? phoneTapIndicator.querySelector('.phone-pause-icon') : null;

    if (!phoneVideo) return;

    phoneVideo.muted = true;
    phoneVideo.playsInline = true;
    phoneVideo.setAttribute('webkit-playsinline', 'true');
    // Playback starts when it scrolls into view (see section 28)

    function togglePhonePlayback() {
      if (typeof audioFx !== 'undefined') audioFx.playClick();
      if (phoneVideo.paused) {
        phoneVideo.play().then(() => {
          if (phoneFrame) phoneFrame.classList.remove('is-paused');
          if (phoneLiveText) phoneLiveText.textContent = 'LIVE UI';
          if (phonePlayIcon) phonePlayIcon.style.display = 'none';
          if (phonePauseIcon) phonePauseIcon.style.display = 'block';
        }).catch(() => {});
      } else {
        phoneVideo.pause();
        if (phoneFrame) phoneFrame.classList.add('is-paused');
        if (phoneLiveText) phoneLiveText.textContent = 'PAUSED';
        if (phonePlayIcon) phonePlayIcon.style.display = 'block';
        if (phonePauseIcon) phonePauseIcon.style.display = 'none';
      }
    }

    if (phoneFrame) {
      phoneFrame.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePhonePlayback();
      });
      phoneFrame.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          togglePhonePlayback();
        }
      });
    }
  }
  initPhoneMockupController();

  /* ── 28. Lazy Video Autoplay Engine ──────────────────────────
     Looping background videos (data-autoplay) use preload="none" in the
     HTML, so nothing downloads at page load. Each one starts when it
     scrolls into view and pauses when it leaves, so only on-screen
     videos use bandwidth. A video the visitor paused stays paused. */
  function initUniversalMobileVideoAutoplay() {
    const isAutoLoop = (v) =>
      v.hasAttribute('autoplay') || v.hasAttribute('data-autoplay') ||
      v.classList.contains('phone-screen-video') || v.classList.contains('nle-monitor-video');

    const loopVideos = Array.from(document.querySelectorAll('video')).filter(isAutoLoop);
    const visible = new Set();

    loopVideos.forEach(v => {
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('webkit-playsinline', 'true');
      v.addEventListener('playing', () => { v._started = true; });
    });

    const startVideo = (v) => {
      // Start if it never played, or if we paused it for being off screen
      if (v.paused && (!v._started || v._autoPaused)) {
        v._autoPaused = false;
        v.play().catch(() => {});
      }
    };

    if (!('IntersectionObserver' in window)) {
      loopVideos.forEach(startVideo);
      return;
    }

    const looperObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const vid = entry.target;
        if (entry.isIntersecting) {
          visible.add(vid);
          startVideo(vid);
        } else {
          visible.delete(vid);
          if (!vid.paused) {
            vid._autoPaused = true;
            vid.pause();
          }
        }
      });
    }, { threshold: 0.15 });

    loopVideos.forEach(v => looperObserver.observe(v));

    // iOS Safari / Android Chrome: retry on-screen videos after the first gesture
    const unlockVideosOnGesture = () => visible.forEach(startVideo);
    ['touchstart', 'touchend', 'pointerdown', 'scroll'].forEach(evt => {
      window.addEventListener(evt, unlockVideosOnGesture, { passive: true, once: true });
    });
  }
  initUniversalMobileVideoAutoplay();

  /* ── 19. Digital Rights & Media Download Prevention ───────── */
  // Prevent right-click context menu on all images, videos, canvas, and media showcases
  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('img, video, .hero-video-wrapper, .earth-globe-wrapper, .about-process-card, .brand-mockups-stage, .work-stage, .work-slide, .campaign-card, .prototype-scroll-frame, .reel-expanding-container, .nle-monitor-stage, .nle-studio-frame')) {
      e.preventDefault();
      return false;
    }
  }, { passive: false });

  // Prevent drag-to-desktop / drag-to-folder on all media
  document.addEventListener('dragstart', (e) => {
    if (e.target.closest('img, video, .work-slide')) {
      e.preventDefault();
      return false;
    }
  }, { passive: false });

  // Block keyboard shortcuts commonly used to scrape/download media (Ctrl+S, Cmd+S)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      return false;
    }
  }, { passive: false });


  /* ── 20. Campaign Full-Resolution Lightbox Modal Controller ─── */
  function initCampaignLightbox() {
    const lightbox = document.getElementById('campaignLightbox');
    if (!lightbox) return;

    const cards = Array.from(document.querySelectorAll('.campaign-card'));
    if (!cards.length) return;

    const mainImg = document.getElementById('lightboxMainImg');
    const tagEl = document.getElementById('lightboxTag');
    const statEl = document.getElementById('lightboxStat');
    const titleEl = document.getElementById('lightboxTitle');
    const descEl = document.getElementById('lightboxDesc');
    const counterEl = document.getElementById('lightboxCounter');
    const closeBtn = document.getElementById('lightboxCloseBtn');
    const backdrop = document.getElementById('lightboxBackdrop');
    const prevBtn = document.getElementById('lightboxPrevBtn');
    const nextBtn = document.getElementById('lightboxNextBtn');

    let currentIndex = 0;

    // Collect data from each card
    const campaignItems = cards.map((card) => {
      const img = card.querySelector('.campaign-graphic-img');
      const tag = card.querySelector('.campaign-tag-badge');
      const stat = card.querySelector('.campaign-stat-badge');
      const title = card.querySelector('.campaign-client-title');
      const desc = card.querySelector('.campaign-client-sub');

      return {
        src: img ? img.getAttribute('src') : '',
        alt: img ? img.getAttribute('alt') : '',
        tag: tag ? tag.textContent.trim() : 'CAMPAIGN',
        stat: stat ? stat.textContent.trim() : '',
        title: title ? title.textContent.trim() : '',
        desc: desc ? desc.textContent.trim() : ''
      };
    });

    function showIndex(idx) {
      if (idx < 0) idx = campaignItems.length - 1;
      if (idx >= campaignItems.length) idx = 0;
      currentIndex = idx;

      const item = campaignItems[currentIndex];
      if (!item) return;

      if (mainImg) {
        mainImg.src = item.src;
        mainImg.alt = item.alt;
      }
      if (tagEl) tagEl.textContent = item.tag;
      if (statEl) {
        statEl.textContent = item.stat;
        statEl.style.display = item.stat ? 'inline-block' : 'none';
      }
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (counterEl) {
        const cur = String(currentIndex + 1).padStart(2, '0');
        const tot = String(campaignItems.length).padStart(2, '0');
        counterEl.textContent = `${cur} / ${tot}`;
      }
    }

    function openLightbox(idx) {
      showIndex(idx);
      lightbox.classList.add('is-active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (typeof audioFx !== 'undefined') audioFx.playClick();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    }

    // Attach click to each card
    cards.forEach((card, idx) => {
      card.addEventListener('click', () => openLightbox(idx));
    });

    // Close events
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);

    // Nav events
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showIndex(currentIndex - 1);
        if (typeof audioFx !== 'undefined') audioFx.playClick();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        showIndex(currentIndex + 1);
        if (typeof audioFx !== 'undefined') audioFx.playClick();
      });
    }

    // Keyboard navigation
    window.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showIndex(currentIndex - 1);
      if (e.key === 'ArrowRight') showIndex(currentIndex + 1);
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    lightbox.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
          if (deltaX < 0) {
            showIndex(currentIndex + 1);
          } else {
            showIndex(currentIndex - 1);
          }
        }
      }
    }, { passive: true });
  }
  initCampaignLightbox();

});


