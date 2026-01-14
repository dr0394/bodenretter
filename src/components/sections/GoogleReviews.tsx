import { Star } from 'lucide-react';

interface GoogleReviewsProps {
  onCTAClick: () => void;
}

export default function GoogleReviews({ onCTAClick }: GoogleReviewsProps) {
  const reviews = [
    {
      name: 'Johannes',
      rating: 5,
      text: 'Schnelle, kompetente Hilfe und termingenau. Das Team war sehr freundlich und das Preis-Leistungs-Verhältnis ist ausgezeichnet. Unser Boden sieht wieder fantastisch aus!',
      date: 'vor 2 Monaten',
    },
    {
      name: 'Max B.',
      rating: 5,
      text: 'Der Boden sieht aus wie neu! Freundlicher Service, schnelle und saubere Arbeit. Besonders positiv: Die nachhaltige Lösung statt kompletter Austausch. Sehr empfehlenswert!',
      date: 'vor 3 Monaten',
    },
    {
      name: 'Marc Mascheck',
      rating: 5,
      text: 'Unser Linoleum strahlt wieder! Die Liebe zum Detail und professionelle Ausführung haben uns überzeugt. Absolut empfehlenswert für jeden, der seinen Boden renovieren möchte.',
      date: 'vor 4 Monaten',
    },
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <svg width="32" height="32" viewBox="0 0 24 24">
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
            <h2 className="text-4xl font-bold text-white">Google Bewertungen</h2>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-3xl font-bold text-white">4,9</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={24}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
          </div>
          <p className="text-gray-300">Basierend auf 10 Bewertungen</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-800"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center font-bold text-accent text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white">{review.name}</h3>
                  <p className="text-sm text-gray-400">{review.date}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-300">{review.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={onCTAClick}
            className="bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Jetzt anfragen
          </button>
        </div>
      </div>
    </section>
  );
}
