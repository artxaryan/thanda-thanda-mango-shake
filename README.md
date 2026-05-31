# MANGO — The Only One That Matters

A premium, cinematic, sarcasm-driven single-page website celebrating mango shake as the pinnacle of human achievement.

Built exactly to your specifications:
- Jesko Jets (jeskojets.com) inspired scroll experience
- Full 90-frame scroll-scrubbed cinematic animation
- Sophisticated dry sarcasm (nothing else on the site)
- Professional, clean, minimalist luxury design
- Ends with **"Made by Aryan (With love for Mango)"**

## How to View

### Best Experience (Recommended)

1. Open the folder in a modern browser (Chrome, Arc, Firefox, Safari)
2. Double-click `index.html` **OR** right-click → Open With → Your browser

The animation will start preloading the 90 frames (takes 1–3 seconds on most machines).

### For Perfect Scroll (Best Results)

Run a local server:

```bash
# Python
python3 -m http.server 8000

# Then open http://localhost:8000 in your browser
```

Local server gives slightly better image loading behavior than `file://`.

## Controls

- **Desktop**: Scroll normally through the long "The Sequence" section. The mango shake video plays frame-by-frame in perfect sync.
- **Mobile**: Tap anywhere on the cinematic image area to manually scrub through the sequence.
- **Keyboard** (while the sequence is visible): Arrow keys left/right or up/down also scrub the animation.

Type the word `mango` anywhere on the page to instantly jump to the cinematic sequence (easter egg).

## Files

- `index.html` — The complete experience
- `styles.css` — Refined typography & premium details
- `script.js` — The 90-frame scroll scrubber + all interactions
- `ezgif-5b0f4c00e6280c8e-jpg/` — Your original 90 frames (do not rename)

## Technical Notes

- Uses GSAP + ScrollTrigger (loaded via CDN) for buttery cinematic scrubbing
- Canvas-based rendering for 60fps performance even with 90 high-res frames
- All motion is restrained and intentional (Jesko Jets philosophy)
- Fully responsive with excellent mobile support

## Credit

At the very bottom:

> **Made by Aryan**  
> WITH LOVE FOR MANGO

---

This is the only website you will ever need. All others are merely hydration.