/**
 * MANGO — The Only One
 * Entire website is one continuous full-screen scroll-scrubbed animation.
 * All text is overlaid on the moving frames from start to finish.
 */

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 90;
const FRAMES_PATH = './ezgif-5b0f4c00e6280c8e-jpg/ezgif-frame-';

let frames = [];
let currentFrameIndex = 0;
let canvas, ctx;
let isLoaded = false;

// ============================================
// PRELOAD FRAMES
// ============================================
function preloadFrames() {
  const promises = [];
  const loadingEl = document.getElementById('loading-progress');

  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const promise = new Promise((resolve) => {
      const img = new Image();
      const padded = String(i).padStart(3, '0');
      img.src = `${FRAMES_PATH}${padded}.jpg`;

      img.onload = () => {
        frames[i - 1] = img;
        if (loadingEl) loadingEl.textContent = `${String(i).padStart(2, '0')} / 90`;
        resolve(img);
      };

      img.onerror = () => {
        const fallback = document.createElement('canvas');
        fallback.width = 1920;
        fallback.height = 1080;
        const fctx = fallback.getContext('2d');
        fctx.fillStyle = '#111';
        fctx.fillRect(0, 0, 1920, 1080);
        frames[i - 1] = fallback;
        resolve(fallback);
      };
    });
    promises.push(promise);
  }

  return Promise.all(promises).then(() => {
    isLoaded = true;
    const loader = document.getElementById('scrub-loading');
    if (loader) loader.style.display = 'none';
    console.log('%c[MANGO] All frames loaded. Full-page animation active.', 'color:#C88A2E');
  });
}

// ============================================
// SETUP FULL-SCREEN CANVAS — Strictly full bleed
// ============================================
function setupCanvas() {
  canvas = document.getElementById('global-canvas');
  if (!canvas) return;

  ctx = canvas.getContext('2d', { alpha: false });

  function getViewportSize() {
    // Use visualViewport when available (much better on mobile for dynamic toolbars)
    if (window.visualViewport) {
      return {
        width: window.visualViewport.width,
        height: window.visualViewport.height,
      };
    }
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const { width: cssWidth, height: cssHeight } = getViewportSize();

    // Force display size
    canvas.style.setProperty('width', cssWidth + 'px', 'important');
    canvas.style.setProperty('height', cssHeight + 'px', 'important');
    canvas.style.setProperty('position', 'fixed', 'important');
    canvas.style.setProperty('top', '0', 'important');
    canvas.style.setProperty('left', '0', 'important');
    canvas.style.setProperty('z-index', '-2', 'important');

    // Set internal resolution
    canvas.width = Math.floor(cssWidth * dpr);
    canvas.height = Math.floor(cssHeight * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function scheduleResize(delay = 120) {
    clearTimeout(window._resizeTimer);
    window._resizeTimer = setTimeout(() => {
      resize();
      if (frames.length > 0) drawFrame(currentFrameIndex);
    }, delay);
  }

  // Main resize listeners (avoid listening to scroll events for resize on mobile)
  window.addEventListener('resize', () => scheduleResize(150));
  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      resize();
      if (frames.length > 0) drawFrame(currentFrameIndex);
    }, 400);
  });

  if (window.visualViewport) {
    // Only listen to actual size changes, not scroll
    window.visualViewport.addEventListener('resize', () => scheduleResize(150));
  }

  // On mobile, resize once after scrolling stops (prevents zoom artifacts during scroll)
  let scrollEndTimer;
  const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;

  if (isMobile) {
    window.addEventListener('scroll', () => {
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(() => {
        resize();
        if (frames.length > 0) drawFrame(currentFrameIndex);
      }, 350);
    }, { passive: true });
  }

  // Initial size + first draw
  resize();

  // Safety: force one more resize after images load
  setTimeout(() => {
    if (frames.length > 0) {
      resize();
    }
  }, 150);
}

// ============================================
// SCROLL-BASED LIGHT DULLING OVERLAY
// Background stays clear in hero, then gently becomes lightly dull
// ============================================
function setupScrollDulling() {
  const overlay = document.getElementById('dulling-overlay');
  if (!overlay) return;

  const heroHeight = window.innerHeight;

  const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;

  const updateDulling = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    let opacity = 0;

    if (scrollY > heroHeight * 0.12) {
      const progress = (scrollY - heroHeight * 0.12) / (heroHeight * 0.8);
      // Gentler on mobile for performance and feel
      const maxOpacity = isMobile ? 0.22 : 0.28;
      opacity = Math.min(progress * maxOpacity, maxOpacity);
    }

    overlay.style.opacity = opacity.toFixed(3);

    // Note: We no longer apply filter to the canvas on scroll.
    // This was causing the "zooming" visual glitch.
    // Dulling now happens only through the overlay for smoothness.
  };

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateDulling();
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    // heroHeight will be slightly off after resize, but it's acceptable
    updateDulling();
  });

  // Initial state
  updateDulling();
}

// ============================================
// DRAW CURRENT FRAME — True full screen cover, no bars
// ============================================
function drawFrame(index) {
  if (!ctx || !canvas || !frames[index]) return;

  const img = frames[index];

  // Use CSS pixel dimensions (after setTransform, we draw in CSS pixels)
  const w = window.innerWidth;
  const h = window.innerHeight;

  // Clear full screen
  ctx.fillStyle = '#0A0806';
  ctx.fillRect(0, 0, w, h);

  // Cover calculation + slight zoom out (makes animation feel smaller)
  const imgRatio = img.width / img.height;
  const screenRatio = w / h;

  let drawW, drawH, offsetX, offsetY;

  if (imgRatio > screenRatio) {
    // Image wider than screen → match height, crop left/right
    drawH = h;
    drawW = drawH * imgRatio;
    offsetX = (w - drawW) / 2;
    offsetY = 0;
  } else {
    // Image taller than screen → match width, crop top/bottom
    drawW = w;
    drawH = drawW / imgRatio;
    offsetX = 0;
    offsetY = (h - drawH) / 2;
  }

  // No zoom out for now (back to original full cover)
  // const zoomOut = 1.0;
  // drawW *= zoomOut;
  // drawH *= zoomOut;
  // offsetX = (w - drawW) / 2;
  // offsetY = (h - drawH) / 2;

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

  // Very subtle vignette
  const grad = ctx.createRadialGradient(
    w * 0.5, h * 0.5, Math.min(w, h) * 0.45,
    w * 0.5, h * 0.5, Math.max(w, h) * 0.98
  );
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

// ============================================
// MASTER SCROLL → FRAME MAPPING (Mobile friendly)
// ============================================
let lastScrollProgress = 0;

function setupGlobalScrub() {
  const updateFrameFromScroll = () => {
    if (!isLoaded || frames.length === 0) return;

    const scrollTop = window.scrollY || window.pageYOffset;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

    let progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
    progress = Math.max(0, Math.min(1, progress));

    // Only update if progress changed meaningfully (saves performance on mobile)
    if (Math.abs(progress - lastScrollProgress) < 0.002) return;

    lastScrollProgress = progress;

    let targetIndex = Math.floor(progress * (TOTAL_FRAMES - 1));
    targetIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, targetIndex));

    if (targetIndex !== currentFrameIndex) {
      currentFrameIndex = targetIndex;
      drawFrame(currentFrameIndex);
    }
  };

  // Use GSAP ticker + throttle for mobile smoothness
  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateFrameFromScroll();
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  // Also use GSAP ticker as backup for very smooth cases
  gsap.ticker.add(updateFrameFromScroll);

  window.addEventListener('resize', () => {
    setTimeout(updateFrameFromScroll, 80);
  });

  // Initial draw
  setTimeout(() => {
    if (frames.length > 0) drawFrame(0);
  }, 180);
}

// ============================================
// PREMIUM TEXT REVEALS (Cinematic luxury feel)
// ============================================
function setupTextReveals() {
  const elements = document.querySelectorAll('h1, h2, h3, .premium-body, .chapter-label');

  elements.forEach((el, index) => {
    gsap.fromTo(el, 
      {
        opacity: 0,
        y: 28,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
        delay: index * 0.015,
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        }
      }
    );
  });
}

// ============================================
// INIT
// ============================================
async function init() {
  setupCanvas();
  await preloadFrames();

  setupGlobalScrub();
  setupTextReveals();
  setupScrollDulling();

  // Make sure first frame is visible immediately
  if (frames.length > 0) {
    drawFrame(0);
  }

  // Keyboard scrub (for testing)
  document.addEventListener('keydown', (e) => {
    if (!isLoaded) return;
    if (e.key === 'ArrowRight') {
      currentFrameIndex = Math.min(TOTAL_FRAMES - 1, currentFrameIndex + 3);
      drawFrame(currentFrameIndex);
    }
    if (e.key === 'ArrowLeft') {
      currentFrameIndex = Math.max(0, currentFrameIndex - 3);
      drawFrame(currentFrameIndex);
    }
  });

  console.log('%c[MANGO] Full-page continuous animation ready.', 'color:#C88A2E');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
