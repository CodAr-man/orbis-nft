export default function AboutSection() {
  const paragraphText = "A digital object fixed beyond time and place. An exploration of distance, form, and silence in space";

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center bg-deep-navy overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4"
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1831px] w-full mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24 flex flex-col gap-24 lg:gap-32">
        
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 lg:gap-0">
          
          {/* Left: Heading */}
          <div className="relative">
            <h2 className="font-grotesk uppercase text-[32px] sm:text-[48px] lg:text-[60px] leading-[1.05] text-cream">
              Hello! <br />
              I'm orbis
            </h2>
            <span className="absolute bottom-[-10px] right-[-40px] lg:right-[-60px] font-condiment text-neon text-[36px] sm:text-[52px] lg:text-[68px] -rotate-[5deg] mix-blend-exclusion">
              Orbis
            </span>
          </div>

          {/* Right: Paragraph */}
          <div className="font-mono text-[14px] lg:text-[16px] uppercase text-cream max-w-[266px] leading-relaxed">
            {paragraphText}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-row justify-between w-full">
          {/* Left Decorative Column */}
          <div className="flex flex-col gap-8 max-w-[266px]">
            <p className="font-mono text-[14px] lg:text-[16px] uppercase opacity-10 text-[#010828] lg:text-cream leading-relaxed">
              {paragraphText}
            </p>
            <p className="font-mono text-[14px] lg:text-[16px] uppercase opacity-10 text-[#010828] lg:text-cream leading-relaxed">
              {paragraphText}
            </p>
          </div>

          {/* Right Decorative Column (Hidden below lg) */}
          <div className="hidden lg:flex flex-col gap-8 max-w-[266px]">
            <p className="font-mono text-[16px] uppercase opacity-10 text-cream leading-relaxed">
              {paragraphText}
            </p>
            <p className="font-mono text-[16px] uppercase opacity-10 text-cream leading-relaxed">
              {paragraphText}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
