import TextureOverlay from './components/TextureOverlay';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import CollectionSection from './components/CollectionSection';
import CTASection from './components/CTASection';

function App() {
  return (
    <main className="relative bg-[#010828] min-h-screen w-full font-mono text-cream selection:bg-neon selection:text-[#010828] overflow-x-hidden pt-0 m-0">
      <TextureOverlay />
      <HeroSection />
      <AboutSection />
      <CollectionSection />
      <CTASection />
    </main>
  );
}

export default App;
