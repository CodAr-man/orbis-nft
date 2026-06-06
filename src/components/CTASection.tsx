import SocialIcons from './SocialIcons';

export default function CTASection() {
  return (
    <section className="relative w-full bg-deep-navy overflow-hidden flex flex-col justify-end">
      {/* Background Video using native aspect ratio */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-auto block"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
      />

      {/* Content Positioned Absolute over video */}
      <div className="absolute inset-0 flex items-center justify-end z-10 lg:pr-[20%] lg:pl-[15%] px-6">
        <div className="relative flex flex-col items-start w-full max-w-[800px] ml-auto lg:ml-0 md:mr-0 pl-16 sm:pl-24 lg:pl-0 pt-16">
          {/* Accent text absolute to heading block */}
          <span className="absolute top-0 lg:top-[-2rem] left-0 sm:left-4 lg:left-[-6rem] font-condiment text-neon mix-blend-exclusion text-[17px] sm:text-[36px] lg:text-[68px] z-20 transform -translate-y-full">
            Go beyond
          </span>

          <h2 className="font-grotesk text-cream uppercase text-[16px] sm:text-[36px] lg:text-[60px] leading-[1.1] z-10 w-full text-right lg:text-left">
            <div className="mb-4 sm:mb-8 lg:mb-12">JOIN US.</div>
            <div>REVEAL WHAT'S HIDDEN.</div>
            <div>DEFINE WHAT'S NEXT.</div>
            <div>FOLLOW THE SIGNAL.</div>
          </h2>
        </div>
      </div>

      {/* Social Icons positioned absolute bottom-left over the video */}
      <div className="absolute left-[8%] bottom-[12%] lg:bottom-[20%] z-20">
        <SocialIcons variant="cta" />
      </div>
    </section>
  );
}
