# Prompt: Mango Shake Sarcasm Website (Jesko Jets Style)

Copy and paste the entire content below into your AI coding tool.

---

**Build a single-page, cinematic, scroll-driven website** that is a love letter (with heavy sophisticated sarcasm) exclusively to mango shake.

## Design & Animation Reference

Make it feel like the award-winning Jesko Jets website (jeskojets.com):

- Minimalist luxury aesthetic
- Cinematic, intentional, high-end scroll experience
- Generous whitespace
- Elegant pacing
- Smooth, buttery scroll-driven animations (not flashy or cheap)
- The entire page should feel like a refined narrative journey when scrolling vertically

Use GSAP + ScrollTrigger (or equivalent) for all scroll-linked motion. Consider adding Lenis for ultra-smooth scrolling.

## Core Interaction — The Scroll-Scrubbing Animation

This is the hero of the experience:

You have **90 high-quality JPG frames** located in `ezgif-5b0f4c00e6280c8e-jpg/` (ezgif-frame-001.jpg through ezgif-frame-090.jpg).

Create a large, full-bleed or near full-bleed **scroll-scrubbed animation section** where:
- As the user scrolls vertically through a tall dedicated section, the mango shake video plays forward frame-by-frame in perfect sync with scroll progress.
- The animation should feel premium and cinematic (like a slow-motion product film).
- Use a `<canvas>` element or a highly optimized single `<img>` tag with `requestAnimationFrame` driven by ScrollTrigger scrub for buttery performance.
- Preload all 90 frames on page load.
- The sequence shows: pristine perfect mango shake → elegant tilting → dramatic, beautiful spilling/splashing of thick mango shake.

This section should feel like the "flight window" or "exterior-to-interior reveal" moments in Jesko Jets — the scroll itself becomes the storytelling device.

## Overall Tone & Content Direction

**All content on the entire website must be about mango shake only.**

Tone: Sophisticated sarcasm / dry, elegant wit. Think high-end luxury brand copy, but applied absurdly and hilariously to mango shake.

- Position mango shake as objectively superior to every other human experience
- Mock people who drink water, coffee, wine, or anything else with refined disdain
- Treat the act of drinking mango shake with the reverence usually reserved for fine wine or private aviation
- Never break character. Never be crude.

## Page Structure (Long Vertical Scroll)

1. **Fixed Minimal Navigation**
   - Very restrained. Logo (just "MANGO" or "THE SHAKE" in elegant typography) + 2-3 subtle section links + maybe a tiny "Acquire" button that scrolls to the end.

2. **Hero Section**
   - Massive, impactful headline
   - Subheadline with perfect sarcasm
   - The first frame (or very beginning) of the animation visible
   - Subtle "Scroll to begin the ritual" prompt

3. **The Ritual Section**
   - Elegant typography
   - Short paragraphs describing the sacred process of acquiring and consuming mango shake
   - Very Jesko Jets energy — confident, minimal, slightly pretentious in the best way

4. **The Scroll-Scrubbing Cinematic Experience** (The Main Event)
   - Very tall vertical section
   - The 90-frame animation is the dominant visual
   - Overlay or side text that changes or reveals in sync with scroll position (optional but powerful)
   - Headlines and body copy that feel like they are narrating the visual journey

5. **The Ingredients (Or: Why Everything Else Is Insulting)**
   - Sarcastic breakdown of what makes a proper mango shake
   - Mock serious tone about mangoes, ice, blending technique, cup condensation, straw angle, etc.

6. **The Hierarchy of Liquids**
   - A refined, almost academic-feeling section that ranks beverages
   - Mango shake is #1 by a mile. Everything else is tragic.

7. **The Perfect Moment**
   - Poetic but sarcastic description of when and how mango shake should be consumed
   - The only correct emotional state while drinking it

8. **Final Statement / Closing**
   - One last powerful, sarcastic line about mango shake being the answer to humanity's problems

9. **Footer / Credit (Exact requirement)**
   - At the absolute bottom of the page, after everything else:
     **"Made by Aryan (With love for Mango)"**
   - Make this feel intentional and beautiful, not tacked on. Elegant typography. Maybe with a very subtle line or visual separator above it.

## Visual Design System

**Color Palette** (warm, luxurious, mango-inspired but sophisticated):
- Deep warm brown / espresso (#2C2522 or similar)
- Rich cream / off-white (#F8F1E3)
- Warm golden yellow / saffron accents (#E8A838, #D98C2E)
- Subtle dark accents and soft blacks
- Very restrained use of the bright mango yellow — mostly for emphasis

**Typography**:
- Elegant serif for large headlines (Playfair Display, Cormorant, or similar)
- Refined, slightly condensed sans-serif for body and UI (Inter, Satoshi, or similar)
- Generous line-height and letter-spacing where appropriate

**Layout**:
- Maximum width around 1280-1440px
- Excellent use of negative space
- Text blocks never feel cramped
- Beautiful vertical rhythm

**Motion Philosophy**:
- Everything feels expensive and intentional
- No bouncy or playful easing unless it serves the sarcasm
- Prefer slow, smooth, cinematic easing
- Elements fade, slide, scale, or pin with purpose

## Technical Requirements

- Fully responsive (excellent experience on desktop, tablet, and mobile)
- All 90 frames must be referenced correctly from the folder `ezgif-5b0f4c00e6280c8e-jpg/`
- Excellent performance — the frame scrub animation must stay at 60fps even on mid-range devices
- Preload strategy for the frames
- Proper semantic HTML and accessibility basics
- Fast initial load (lazy load frames if possible, or smart preloading)

## Recommended Tech Stack

Best option: **Next.js 15 (App Router) + TypeScript + Tailwind CSS + GSAP + ScrollTrigger + Lenis**

Alternative (if you want something simpler): Clean vanilla HTML + Tailwind + GSAP + ScrollTrigger (still excellent results)

## Name Ideas (pick one or create similar)

- MANGO
- THE ONLY SHAKE
- BLISS PROTOCOL
- MANGO SUPRÊME
- THE SHAKE

Or simply use "MANGO BLISS" with heavy ironic luxury treatment.

## Final Instructions

- The website must feel expensive and professional from the first pixel.
- The sarcasm should make people smile or laugh while still admiring how beautiful it looks.
- Do not add any unrelated content. Everything serves the mango shake narrative.
- At the very end of the entire scroll, the last thing the user sees is "Made by Aryan (With love for Mango)" — treat it with care.

Build this with the same level of craft and restraint that made Jesko Jets win Site of the Day.

---

**End of prompt. Paste everything above the line into your AI coding tool.**