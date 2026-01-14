import Hero from '@/components/home/Hero';
import FeaturedArtworks from '@/components/home/FeaturedArtworks';
import AboutArtist from '@/components/home/AboutArtist';
import HowToBuy from '@/components/home/HowToBuy';

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Hero />
      <FeaturedArtworks />
      <AboutArtist />
      <HowToBuy />
    </div>
  );
}
