import { Shield, Sparkles, Palette, ArrowRight } from 'lucide-react';

interface LeistungenProps {
  onCTAClick: () => void;
}

export default function Leistungen({ onCTAClick }: LeistungenProps) {
  const services = [
    {
      icon: Shield,
      title: 'Beschichtungen',
      features: [
        'Für Vinyl, LVT, Designplanken, PVC, Kautschuk',
        'Abriebbeständigkeit nach ISO 5470-1:1999',
        'Hygienestandards TRBA 250, Schutz vor MRSA',
        'Beständig gegen Flecken & Desinfektionsmittel',
      ],
      color: 'from-blue-500/10 to-blue-600/5',
      borderColor: 'border-blue-500/30',
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-400',
    },
    {
      icon: Sparkles,
      title: 'Individuelle Lösungen',
      features: [
        'Für hohe Anforderungen (z.B. Gesundheitswesen)',
        'Schutz vor Abrieb bei hoher Frequentierung',
        'Fugen/Kratzer reinigen & versiegeln',
        'Keine Ausfallzeiten – in Ihrer Abwesenheit',
      ],
      color: 'from-accent/10 to-accent/5',
      borderColor: 'border-accent/30',
      iconBg: 'bg-accent/10',
      iconColor: 'text-accent',
    },
    {
      icon: Palette,
      title: 'Colour-System',
      features: [
        'Alte, ergraute Böden in Wunschfarbe',
        'Wie neu aussehen lassen',
        'Individuelle Farbgestaltung möglich',
        'Langlebige Farbversiegelung',
      ],
      color: 'from-purple-500/10 to-purple-600/5',
      borderColor: 'border-purple-500/30',
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-400',
    },
  ];

  return (
    <section id="leistungen" className="py-24 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-5 py-2 rounded-full mb-6 border border-accent/20">
            <Shield className="text-accent" size={18} />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Unsere Expertise</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Unsere <span className="text-accent">Leistungen</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Professionelle Lösungen für alle elastischen Bodenbeläge – Mit modernster Technologie und handwerklicher Präzision
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group relative bg-gradient-to-br ${service.color} backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-accent/20 transition-all duration-500 border ${service.borderColor} hover:border-accent/50 hover:-translate-y-2`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className={`w-20 h-20 ${service.iconBg} rounded-2xl flex items-center justify-center mb-6 border ${service.borderColor} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={service.iconColor} size={36} />
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>

                  <ul className="space-y-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300 group-hover:text-white transition-colors duration-300">
                        <div className="flex-shrink-0 w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center mt-0.5">
                          <span className="text-accent text-sm font-bold">✓</span>
                        </div>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-6 border-t border-white/10">
                    <button className="flex items-center gap-2 text-accent font-semibold group-hover:gap-4 transition-all duration-300">
                      <span>Mehr erfahren</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={onCTAClick}
            className="group relative bg-accent hover:bg-accent-dark text-black px-12 py-5 rounded-xl text-lg font-bold transition-all duration-300 shadow-2xl hover:shadow-accent/50 hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              Kostenlose Beratung anfragen
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
