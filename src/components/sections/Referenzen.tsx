import { Star, ArrowRight } from 'lucide-react';

export default function Referenzen() {
  const beforeAfterImages = [
    {
      before: 'https://images.unsplash.com/photo-1548268364-3acee266b695?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFya2V0dHxlbnwwfHwwfHx8MA%3D%3D',
      after: 'https://media.istockphoto.com/id/2184298838/de/foto/m%C3%A4nnlicher-operativer-reinigung-des-werkstattbodens-mit-kraftmaschine.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rqq77X6orGlOSvdO0Xw728Q-IFPoH_o04krjWWmg8f0=',
      title: 'Werkstattboden Renovierung',
      location: 'Industriehalle München',
    },
    {
      before: 'https://media.istockphoto.com/id/2184298838/de/foto/m%C3%A4nnlicher-operativer-reinigung-des-werkstattbodens-mit-kraftmaschine.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rqq77X6orGlOSvdO0Xw728Q-IFPoH_o04krjWWmg8f0=',
      after: 'https://images.unsplash.com/photo-1548268364-3acee266b695?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFya2V0dHxlbnwwfHwwfHx8MA%3D%3D',
      title: 'PVC Beschichtung',
      location: 'Bürokomplex Berlin',
    },
  ];

  const galleryImages = [
    'https://media.istockphoto.com/id/2184298838/de/foto/m%C3%A4nnlicher-operativer-reinigung-des-werkstattbodens-mit-kraftmaschine.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rqq77X6orGlOSvdO0Xw728Q-IFPoH_o04krjWWmg8f0=',
    'https://images.unsplash.com/photo-1548268364-3acee266b695?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFya2V0dHxlbnwwfHwwfHx8MA%3D%3D',
    'https://media.istockphoto.com/id/2184298838/de/foto/m%C3%A4nnlicher-operativer-reinigung-des-werkstattbodens-mit-kraftmaschine.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rqq77X6orGlOSvdO0Xw728Q-IFPoH_o04krjWWmg8f0=',
    'https://images.unsplash.com/photo-1548268364-3acee266b695?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFya2V0dHxlbnwwfHwwfHx8MA%3D%3D',
    'https://media.istockphoto.com/id/2184298838/de/foto/m%C3%A4nnlicher-operativer-reinigung-des-werkstattbodens-mit-kraftmaschine.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rqq77X6orGlOSvdO0Xw728Q-IFPoH_o04krjWWmg8f0=',
    'https://images.unsplash.com/photo-1548268364-3acee266b695?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFya2V0dHxlbnwwfHwwfHx8MA%3D%3D',
    'https://media.istockphoto.com/id/2184298838/de/foto/m%C3%A4nnlicher-operativer-reinigung-des-werkstattbodens-mit-kraftmaschine.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rqq77X6orGlOSvdO0Xw728Q-IFPoH_o04krjWWmg8f0=',
    'https://images.unsplash.com/photo-1548268364-3acee266b695?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFya2V0dHxlbnwwfHwwfHx8MA%3D%3D',
  ];

  return (
    <section id="referenzen" className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-5 py-2 rounded-full mb-6 border border-accent/20">
            <Star className="text-accent fill-accent" size={18} />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Unsere Projekte</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="text-accent">Vorher-Nachher</span> Impressionen
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Sehen Sie selbst, wie wir alte Böden in neuwertige Flächen verwandeln
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {beforeAfterImages.map((item, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm rounded-3xl p-8 border border-gray-700 hover:border-accent/50 transition-all duration-500 shadow-2xl hover:shadow-accent/20 hover:-translate-y-2"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-accent transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{item.location}</p>
                </div>
                <div className="flex items-center gap-1 bg-accent/20 px-3 py-1.5 rounded-full">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-accent text-accent" />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="relative group/item">
                  <div className="absolute -top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                    Vorher
                  </div>
                  <div className="overflow-hidden rounded-2xl border-2 border-gray-700">
                    <img
                      src={item.before}
                      alt="Vorher"
                      className="w-full h-64 object-cover group-hover/item:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="relative group/item">
                  <div className="absolute -top-3 left-3 bg-accent text-black px-3 py-1 rounded-full text-xs font-bold z-10">
                    Nachher
                  </div>
                  <div className="overflow-hidden rounded-2xl border-2 border-accent/50">
                    <img
                      src={item.after}
                      alt="Nachher"
                      className="w-full h-64 object-cover group-hover/item:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-700 flex items-center justify-between">
                <div className="text-gray-400 text-sm">Durchführung: 2-3 Tage</div>
                <button className="flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all duration-300">
                  <span>Details ansehen</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-white text-center mb-10">
            Weitere <span className="text-accent">Projektimpressionen</span>
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-2xl border border-gray-700 hover:border-accent/50 transition-all duration-300 shadow-xl hover:shadow-accent/20"
            >
              <img
                src={image}
                alt={`Referenz ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Projekt #{index + 1}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm px-8 py-6 rounded-2xl border border-gray-700">
            <div className="text-left">
              <div className="text-white font-bold text-2xl">500+ Projekte</div>
              <div className="text-gray-400">Erfolgreich abgeschlossen</div>
            </div>
            <div className="w-px h-12 bg-gray-700"></div>
            <div className="text-left">
              <div className="text-white font-bold text-2xl">4,9 Sterne</div>
              <div className="text-gray-400">Durchschnittliche Bewertung</div>
            </div>
            <div className="w-px h-12 bg-gray-700"></div>
            <div className="text-left">
              <div className="text-white font-bold text-2xl">100%</div>
              <div className="text-gray-400">Kundenzufriedenheit</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
