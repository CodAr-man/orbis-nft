import { ChevronRight } from 'lucide-react';

const NFTs = [
  {
    videoUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4',
    score: '8.7/10',
  },
  {
    videoUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4',
    score: '9/10',
  },
  {
    videoUrl: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4',
    score: '8.2/10',
  }
];

export default function CollectionSection() {
  return (
    <section className="w-full bg-deep-navy pb-24">
      <div className="max-w-[1831px] mx-auto px-6 md:px-12 lg:px-16 py-16 lg:py-24 flex flex-col gap-16">
        
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 lg:gap-0">
          {/* Left Heading */}
          <div className="flex flex-col">
            <h2 className="font-grotesk uppercase text-[32px] sm:text-[48px] lg:text-[60px] leading-[1.1] text-cream">
              Collection of
            </h2>
            <div className="ml-12 md:ml-24 lg:ml-32 flex items-center gap-4">
              <span className="font-condiment text-neon text-[36px] sm:text-[52px] lg:text-[68px]">
                Space
              </span>
              <h2 className="font-grotesk uppercase text-[32px] sm:text-[48px] lg:text-[60px] leading-[1.1] text-cream">
                objects
              </h2>
            </div>
          </div>

          {/* Right Button */}
          <button className="group flex flex-col items-end">
            <div className="flex items-center gap-2 text-cream font-grotesk uppercase">
              <span className="text-[32px] sm:text-[48px] lg:text-[60px] leading-none">SEE</span>
              <div className="flex flex-col items-start leading-[0.9]">
                <span className="text-[20px] sm:text-[28px] lg:text-[36px]">ALL</span>
                <span className="text-[20px] sm:text-[28px] lg:text-[36px]">CREATORS</span>
              </div>
            </div>
            <div className="w-full h-[6px] sm:h-[8px] lg:h-[10px] bg-neon mt-2 group-hover:scale-x-105 transition-transform origin-right" />
          </button>
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NFTs.map((nft, idx) => (
            <div key={idx} className="liquid-glass rounded-[32px] p-[18px] hover:bg-white/10 transition-colors duration-300 group flex flex-col">
              
              {/* Media Container using aspect trick requested by PRD */}
              <div className="relative w-full pb-[100%] rounded-[24px] overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  src={nft.videoUrl}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Rarity Bar overlay */}
              <div className="liquid-glass rounded-[20px] flex items-center justify-between px-5 py-4 mt-6">
                <div className="flex flex-col">
                  <span className="font-mono uppercase text-[11px] font-bold tracking-wider text-cream/70">
                    Rarity Score:
                  </span>
                  <span className="font-mono text-[16px] text-cream mt-1 font-bold">
                    {nft.score}
                  </span>
                </div>
                
                <button className="w-[48px] h-[48px] rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-purple-500/50 hover:scale-110 transition-transform duration-300">
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
