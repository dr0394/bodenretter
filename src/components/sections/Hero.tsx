import { Check, Star, Sparkles } from 'lucide-react';

interface HeroProps {
  onCTAClick: () => void;
}

export default function Hero({ onCTAClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-black/85 z-10"></div>
        <img
          src="https://media.istockphoto.com/id/2184298838/de/foto/m%C3%A4nnlicher-operativer-reinigung-des-werkstattbodens-mit-kraftmaschine.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rqq77X6orGlOSvdO0Xw728Q-IFPoH_o04krjWWmg8f0="
          alt="Professionelle Bodenrenovierung"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
      </div>

      <div className="absolute inset-0 z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 py-32">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-2xl border border-accent/20">
              <div className="flex items-center gap-1">
                <svg width="22" height="22" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
              <div className="flex items-center">
                <span className="text-xl font-bold mr-1.5">4,9</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
              <span className="text-sm text-gray-600 ml-1">(10 Bewertungen)</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-5 py-2 rounded-full mb-6 border border-accent/30">
            <Sparkles className="text-accent" size={18} />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Meisterhafte Handwerkskunst</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-2xl">
            Ihre Profis für <span className="text-accent">Boden-renovierung</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-100 mb-10 leading-relaxed drop-shadow-lg max-w-2xl">
            Elastische Böden kostengünstig renovieren – schnell, sauber und nachhaltig. Ohne teure Neuverlegung.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {[
              'Kosten sparen statt Boden austauschen',
              'Keine Ausfallzeiten im Betrieb',
              'Hygienisch, kratzfest & leicht zu reinigen',
              'Umweltfreundlich & nachhaltig',
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 bg-black/40 backdrop-blur-sm px-4 py-3 rounded-xl border border-white/10">
                <div className="flex-shrink-0 w-7 h-7 bg-accent rounded-full flex items-center justify-center shadow-lg">
                  <Check size={16} className="text-black font-bold" />
                </div>
                <span className="text-base text-white font-medium leading-relaxed">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onCTAClick}
              className="group relative bg-accent hover:bg-accent-dark text-black px-10 py-5 rounded-xl text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-accent/50 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10">Jetzt anfragen</span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <a
              href="tel:+491234567890"
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-10 py-5 rounded-xl text-lg font-bold transition-all duration-300 border border-white/20 hover:border-accent text-center"
            >
              Direkt anrufen
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-gray-300">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            <span className="text-sm uppercase tracking-wider">Über 500 zufriedene Kunden</span>
          </div>
        </div>
      </div>
    </section>
  );
}
