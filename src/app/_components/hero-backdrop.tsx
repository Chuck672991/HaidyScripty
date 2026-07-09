import Image from "next/image";

/** Fixed silhouette color for the decorative palm shapes — not a themed
 * surface/text role, just artwork, so it stays a literal near-black. */
const PALM_COLOR = "#050714";

/**
 * Vice City skyline art behind the homepage hero only. Purely decorative
 * (the photo, gradients, and palm shapes carry no content), so the whole
 * thing is hidden from assistive tech.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[760px] overflow-hidden">
      <Image
        src="/viceCityBg.jpg"
        alt=""
        fill
        priority
        className="object-cover object-[center_30%] opacity-55 mix-blend-screen"
        style={{ filter: "saturate(0.55) hue-rotate(220deg) brightness(0.5) contrast(1.15)" }}
      />

      {/* Dusk gradient: Ocean Night into Sunset Pink near the horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,15,43,0.55) 0%, rgba(30,20,60,0.35) 38%, rgba(255,92,168,0.28) 58%, rgba(11,15,43,0.92) 82%, var(--background) 100%)",
        }}
      />

      {/* Cyan rim-light haze along the skyline */}
      <div
        className="absolute inset-x-0 top-[40%] h-[180px] blur-[6px]"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(0,240,255,0.16), transparent)" }}
      />

      <div className="absolute bottom-0 left-[-10px] h-[260px] w-[170px]">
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

      <div className="absolute bottom-0 right-[-20px] h-[300px] w-[190px]">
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
