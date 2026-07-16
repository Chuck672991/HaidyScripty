import Image from "next/image";

/** Fixed silhouette color for the decorative palm shapes — not a themed
 * surface/text role, just artwork, so it stays a literal near-black. */
const PALM_COLOR = "#050714";

/**
 * Vice City skyline art behind the homepage hero only. Purely decorative
 * (the photo, gradients, and palm shapes carry no content), so the whole
 * thing is hidden from assistive tech.
 *
 * Section-boundary discipline: this fills `inset-0` of its parent, which
 * must be the hero `<section>` itself (`position: relative; overflow:
 * hidden`) — never a fixed pixel height guessed against the hero's
 * *expected* content height. A guessed height can overshoot the section's
 * actual rendered height (different type sizes/padding per breakpoint,
 * copy changes, etc.), and everything in here — the image, the glows, and
 * especially the palm silhouettes, which paint on top of the fade since
 * they come later in DOM order — would then bleed into whatever section
 * comes after the hero. Binding to the section's own box via `inset-0`
 * makes that impossible by construction instead of by tuned numbers.
 * `-z-10` keeps this behind the hero's own text content (see the stacking
 * note on the root element below).
 *
 * Visibility budget: the image (and the pink/cyan glows) are only allowed
 * to run bright in the top slice of this element — roughly the top 20%
 * on mobile, 30% on desktop, i.e. above where the h1 sits. From there the
 * fade overlay must climb to fully solid `--background` *before* the
 * subcopy paragraph, so body text and both CTA buttons always sit on flat
 * Ocean Night. This is why the fade is two separate layers (mobile/desktop)
 * instead of one set of stops: "top 20%" and "top 30%" are different
 * proportions of a shorter vs. taller box, not just a rescale of the same
 * gradient.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Image
        src="/viceCityBg.jpg"
        alt=""
        fill
        priority
        className="object-cover object-[center_30%] opacity-55 mix-blend-screen"
        style={{ filter: "saturate(0.55) hue-rotate(220deg) brightness(0.5) contrast(1.15)" }}
      />

      {/* Pink horizon glow — pushed to the top-right corner, clear of the
          left-aligned copy/CTA column, and confined to the visible slice. */}
      <div
        className="absolute -top-16 -right-16 h-[220px] w-[360px] sm:h-[360px] sm:w-[560px]"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(255,92,168,0.45) 0%, rgba(255,92,168,0.18) 45%, rgba(255,92,168,0) 75%)",
        }}
      />

      {/* Cyan rim-light haze — kept inside the visible skyline slice, well
          above the fade, so it never brightens the text zone below. */}
      <div
        className="absolute inset-x-0 top-[12%] h-[70px] blur-[6px] sm:top-[18%] sm:h-[130px]"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(0,240,255,0.14), transparent)" }}
      />

      {/* Fade to solid Ocean Night. Monotonic — no brightening dip partway
          down, unlike the previous version, since that dip was sitting
          directly behind the subcopy/CTA row. */}
      <div
        className="absolute inset-0 sm:hidden"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,15,43,0.10) 0%, rgba(11,15,43,0.20) 14%, rgba(11,15,43,0.62) 20%, rgba(11,15,43,0.97) 26%, var(--background) 30%, var(--background) 100%)",
        }}
      />
      <div
        className="absolute inset-0 hidden sm:block"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,15,43,0.08) 0%, rgba(11,15,43,0.16) 26%, rgba(11,15,43,0.55) 32%, rgba(11,15,43,0.96) 38%, var(--background) 42%, var(--background) 100%)",
        }}
      />

      <div className="absolute bottom-0 left-[-10px] h-[260px] w-[170px] origin-bottom-left scale-[0.55] opacity-60 sm:scale-100">
        <div
          className="absolute bottom-0 left-[60px] h-[170px] w-[14px] origin-bottom rotate-[6deg] rounded-lg"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[150px] left-[20px] h-[26px] w-[110px] -rotate-[25deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[158px] left-[30px] h-[24px] w-[100px] rotate-[10deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[168px] left-[55px] h-[22px] w-[95px] rotate-[45deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[158px] left-[70px] h-[20px] w-[90px] rotate-[78deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
      </div>

      <div className="absolute bottom-0 right-[-20px] h-[300px] w-[190px] origin-bottom-right scale-[0.55] sm:scale-100">
        <div
          className="absolute bottom-0 right-[70px] h-[210px] w-[16px] origin-bottom -rotate-[8deg] rounded-lg"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[190px] right-[20px] h-[28px] w-[120px] rotate-[20deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[200px] right-[40px] h-[26px] w-[110px] -rotate-[15deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[210px] right-[65px] h-[24px] w-[100px] -rotate-[50deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
        <div
          className="absolute bottom-[198px] right-[85px] h-[22px] w-[95px] -rotate-[85deg] rounded-full"
          style={{ background: PALM_COLOR }}
        />
      </div>
    </div>
  );
}
