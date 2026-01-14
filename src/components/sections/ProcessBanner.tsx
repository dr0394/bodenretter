import { Send, Search, Wrench, CheckCircle, ArrowRight, Box, Users, Shield, Award } from 'lucide-react';

export default function ProcessBanner() {
  const features = [
    {
      icon: Box,
      title: 'Alle Bodentypen',
      description: 'Wir renovieren alle elastischen Böden: Vinyl, PVC, Linoleum, Kautschuk und Designplanken - für jeden Bereich geeignet.',
    },
    {
      icon: Users,
      title: 'Persönliche Beratung',
      description: 'Individuelle Beratung vor Ort oder telefonisch. Wir nehmen uns Zeit für Ihre Fragen und finden die beste Lösung.',
    },
    {
      icon: Shield,
      title: 'Zertifizierte Qualität',
      description: 'Alle unsere Beschichtungen erfüllen höchste Standards: DIN-geprüft, hygienisch und langlebig für jahrelangen Schutz.',
    },
    {
      icon: Award,
      title: 'Über 20 Jahre Erfahrung',
      description: 'Profitieren Sie von unserem Know-how: Hunderte erfolgreiche Projekte und zufriedene Kunden in ganz Deutschland.',
    },
  ];

  const steps = [
    {
      number: '01',
      icon: Send,
      title: 'Kontaktaufnahme',
      description: 'Sie kontaktieren uns per Formular, E-Mail oder Telefon',
    },
    {
      number: '02',
      icon: Search,
      title: 'Besichtigung',
      description: 'Vor-Ort-Termin zur Begutachtung und detaillierter Bedarfsanalyse',
    },
    {
      number: '03',
      icon: Wrench,
      title: 'Renovierung',
      description: 'Professionelle Durchführung mit modernster Technik',
    },
    {
      number: '04',
      icon: CheckCircle,
      title: 'Qualitätskontrolle',
      description: 'Abschlusskontrolle und Übergabe mit Zufriedenheitsgarantie',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Das erwartet Sie bei den Bodenrettern
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Erleben Sie Qualität, Zuverlässigkeit und Service auf höchstem Niveau mit persönlicher Beratung und professioneller Ausführung.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-accent/30"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <Icon className="text-accent" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100">
          <div className="grid md:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="text-center">
                    <div className="relative mb-6">
                      <div className="text-8xl font-bold text-gray-100 absolute top-0 left-1/2 -translate-x-1/2 -z-10">
                        {step.number}
                      </div>
                      <div className="relative z-10 pt-8">
                        <div className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                          <Icon className="text-white" size={36} />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden md:flex absolute top-16 -right-4 items-center justify-center z-20">
                      <ArrowRight className="text-accent" size={32} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
