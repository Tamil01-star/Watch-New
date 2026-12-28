# Reference Animation Analysis — WATCH NEW

**Reference Video:** `Design/Luxury_watch_commercial_production_f11c4620.mp4`  
**Specs:** `1280 × 720` (16:9), `24 fps`, Duration `4.03s` (`h264`, `yuv420p`)  
**Extracted Frame Sequence:**  
- Desktop: `public/frames/desktop/frame_001.webp` – `frame_120.webp` (`1280 × 720`, 30 fps resampled, `3.19 MB`)  
- Mobile: `public/frames/mobile/frame_001.webp` – `frame_120.webp` (`720 × 406`, 30 fps resampled, `1.33 MB`)  

---

## 1. Visual Tone, Background & Lighting

- **Strict Light Mode:** Warm ivory and champagne studio backdrop (`#F8F7F3` → `#F2EEE6` → `#E8DEC9`) with zero dark sections.
- **Lighting Effects:** Soft diagonal sunlight beams and rippled water-like caustic reflections drifting gently across the studio floor and lower walls.
- **Accent Glint:** Delicate four-point diamond/star specular mark in the lower-right corner of the frame.
- **Product Palette:** Brushed 316L stainless steel, 18K warm champagne/rose gold bezel, indices, crown, and two-tone center links over a concentric sunburst ivory dial.

---

## 2. Scene-by-Scene Frame Breakdown

| Scene | Time Range | WebP Frames | Scroll Range | Watch Position & Scale | Camera & Object Movement | Background & Effects |
| --- | --- | --- | --- | --- | --- | --- |
| **01 · Rising Reveal** | `0.00s – 0.65s` | `001 – 020` | `0% – 17%` | Centered horizontally (`x ≈ 50%`). Starts peeking from bottom edge (`0.00s`), rises cleanly to center-frame portrait (`0.50s`). | Smooth vertical upward rise into upright hero lockup with subtle scale presence. | Bright warm ivory studio sweep with diagonal sunlight caustics moving softly across left and right margins. |
| **02 · Macro Dial** | `0.65s – 1.65s` | `021 – 050` | `17% – 42%` | Full-frame extreme macro angled crop filling `100%` of viewport. | Crisp editorial cut into dial surface. Static-to-subtle sheen progression over concentric guilloché grooves, gold baton markers, dauphine hands (`10:08`), and engraved `WATCH NEW` dial lockup. | Warm champagne metallic specular highlights; shallow edge blur on crystal perimeter. |
| **03 · Case, Bezel & Crown** | `1.65s – 2.50s` | `051 – 076` | `42% – 63%` | Angled three-quarter hero filling central `70–85%` of frame. | Diagonal camera sweep pulling gently back while rotating from front-left dial angle (`1.75s`) to expose the fluted champagne crown, chamfered lugs, brushed two-tone links, and rear folding clasp (`2.25s`). | Soft creamy studio background with smooth bokeh depth separation. |
| **04 · Final Watch & Wordmark** | `2.50s – 4.03s` | `077 – 120` | `63% – 100%` | Full watch centered upright (`x ≈ 50%`, `y ≈ 44%`), floating cleanly above lower horizon. | Smooth orbital pullback turning the watch dead-front while pulling camera back to frame the entire timepiece and lower wordmark negative space. | Rippled champagne sunlight caustics along bottom studio floor. Baked serif **`WATCH NEW`** wordmark wipes/fades left-to-right (`2.50s – 3.25s`), settling into final dark charcoal (`#171717`) hold (`3.25s – 4.03s`). |

---

## 3. Text Placement & Overlay Strategy

Because the reference video already features strong centered product choreography — and a baked **`WATCH NEW`** serif wordmark in Scene 04 (`frame_077 – 120`) — overlay typography must **never** cover the watch dial or duplicate the baked wordmark:

- **Scene 01 (`0% – 17%`):** Minimal floating eyebrow + title tucked cleanly in the **upper-left negative space** (`TIMELESS BY DESIGN.`), keeping the rising watch unobstructed.
- **Scene 02 (`17% – 42%`):** Hairline caption in the **bottom-left margin** (`EVERY SECOND MATTERS.`) highlighting guilloché dial, sapphire glass, and dauphine hands.
- **Scene 03 (`42% – 63%`):** Clean floating editorial note on the **upper-left / lower-right margin** (`PRECISION & FORM.`) pointing to the fluted crown, chamfered 316L lugs, and two-tone bracelet.
- **Scene 04 (`63% – 100%`):** Minimal left/right side micro-specs (`CALIBRE WN-01`, `316L STEEL`, `50M DEPTH`, `SAPPHIRE`) while letting the baked **`WATCH NEW`** wordmark and upright watch breathe unobstructed at center!

Zero opaque white frosted cards covering the watch stage.

---

## 4. Technical Implementation Approach

- **Primary Engine:** HTML5 `<canvas>` 2D rendering `120` preloaded WebP frames (`frame_001.webp` – `frame_120.webp`) with responsive `desktop` / `mobile` selection.
- **Scroll Choreography:** **GSAP + ScrollTrigger** pinning the full-viewport (`100vh`) canvas stage across `+=420%` scroll distance with `scrub: 0.55`.
- **Smooth Interpolation:** **Lenis** smooth scroll + `requestAnimationFrame` exponential smoothing (`lerp = 0.18`) between `currentFrame` and `targetFrame` so scrubbing feels silky with zero flicker or blank frames.
- **HiDPI Rendering:** `devicePixelRatio` clamped to `2` for crisp macro dial lines on Retina displays.
- **Aspect Handling:** `cover` on desktop/landscape (`16:9`) to fill edge-to-edge cleanly; adaptive framing on narrow mobile portrait viewports so the watch remains centered and legible without excessive cropping.

---

## 5. Missing Assets & Notes

- All 4 shots of the uploaded reference video are present and extracted cleanly into `public/frames/{desktop,mobile}/frame_001..120.webp`.
- **Limitation of source video:** Because `Design/Luxury_watch_commercial_production_f11c4620.mp4` is `4.03s` at `24 fps` (~97 unique frames resampled to `120`), rapid transitions between Shot 1 → Shot 2 (`frame_020 → 021`) and Shot 2 → Shot 3 (`frame_050 → 051`) are hard cinematic cuts matching the reference clip itself.
- **Note on baked watermark:** The source video contains a small decorative 4-point diamond star in the bottom-right corner and the baked `WATCH NEW` wordmark in Shot 4. These originate directly from the uploaded reference video.
- **No external video substitution:** No unrelated stock or newly generated videos are used as the hero animation.
