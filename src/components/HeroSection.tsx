import Navbar from './Navbar';
import SocialIcons from './SocialIcons';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full rounded-b-[32px] overflow-hidden bg-deep-navy flex flex-col pb-16 lg:pb-0">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4"
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1831px] w-full mx-auto px-6 md:px-12 lg:px-16 flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-start lg:items-center justify-between pt-8 lg:pt-12">
          {/* Logo */}
          <div className="font-grotesk text-[16px] uppercase text-cream tracking-wide">
            Orbis.Nft
          </div>

          {/* Navigation (Center) - Only visible on desktop */}
          <div className="hidden lg:flex flex-1 justify-center">
            <Navbar />
          </div>

          {/* Desktop Social Icons (Right) */}
          <div className="hidden lg:flex w-[100px] justify-end">
            <SocialIcons className="flex-col gap-4" variant="hero" />
          </div>
        </header>

        {/* Hero Main Content */}
        <div className="flex-1 flex flex-col justify-center mt-16 lg:mt-0">
          <div className="relative max-w-[780px] lg:ml-32">
            <h1 className="font-grotesk uppercase text-[40px] sm:text-[60px] md:text-[75px] lg:text-[90px] leading-[1.05] sm:leading-[1] text-cream">
              Beyond earth <br />
              and ( its ) familiar boundaries
            </h1>
            
            <span className="absolute bottom-4 right-0 lg:-right-12 font-condiment text-neon text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px] -rotate-1 mix-blend-exclusion opacity-90 transform translate-y-full md:translate-y-0">
              Nft collection
            </span>
          </div>

          {/* Mobile Social Icons */}
          <div className="mt-24 flex justify-center lg:hidden">
            <SocialIcons className="flex-row gap-4" variant="hero" />
          </div>
        </div>
      </div>
    </section>
  );
}
