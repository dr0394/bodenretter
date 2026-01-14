interface ParallaxBannerProps {
  imageUrl: string;
  title: string;
  ctaText: string;
  onCTAClick: () => void;
}

export default function ParallaxBanner({
  imageUrl,
  title,
  ctaText,
  onCTAClick,
}: ParallaxBannerProps) {
  return (
    <section
      className="relative h-[300px] sm:h-[400px] md:h-[450px] flex items-center justify-center bg-cover bg-center md:bg-fixed"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8 max-w-3xl mx-auto leading-tight">
          {title}
        </h2>
        <button
          onClick={onCTAClick}
          className="bg-accent hover:bg-accent-dark text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl text-base sm:text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {ctaText}
        </button>
      </div>
    </section>
  );
}
