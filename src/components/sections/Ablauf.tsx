import { Send, MessageSquare, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Ablauf() {
  const steps = [
    {
      icon: Send,
      title: 'Anfrage senden',
      description: 'Füllen Sie unser einfaches Formular aus und schildern Sie Ihr Anliegen.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: MessageSquare,
      title: 'Rückmeldung & Einschätzung',
      description: 'Wir melden uns zeitnah mit einer ersten Einschätzung bei Ihnen zurück.',
      gradient: 'from-accent to-yellow-500',
    },
    {
      icon: Calendar,
      title: 'Termin nach Absprache',
      description: 'Wir vereinbaren einen passenden Termin für die Besichtigung oder direkt die Renovierung.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: CheckCircle2,
      title: 'Renovierung',
      description: 'Schnelle, saubere Durchführung – ohne Ausfallzeiten in Ihrem Betrieb.',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="ablauf" className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-5 py-2 rounded-full mb-6 border border-accent/20">
            <CheckCircle2 className="text-accent" size={18} />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Einfach & Transparent</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            So <span className="text-accent">funktioniert's</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            In 4 einfachen Schritten zu Ihrem renovierten Boden – klar, schnell und ohne Überraschungen
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative group">
                <div className="text-center">
                  <div className="relative z-20 mx-auto mb-8">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl flex items-center justify-center border border-gray-700 group-hover:border-accent/50 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 shadow-2xl">
                      <div className={`w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center`}>
                        <Icon className="text-white" size={36} />
                      </div>
                    </div>
                    <div className="absolute -top-3 -right-3 w-12 h-12 bg-accent text-black rounded-full flex items-center justify-center font-bold text-xl shadow-lg border-4 border-gray-900 z-30">
                      {index + 1}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {step.description}
                  </p>

                  {index < steps.length - 1 && (
                    <div className="hidden md:flex absolute top-16 -right-4 z-10 items-center justify-center">
                      <ArrowRight className="text-accent/50" size={24} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm px-10 py-8 rounded-2xl border border-gray-700">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center">
                <CheckCircle2 className="text-accent" size={32} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-2xl">Schnelle Umsetzung</div>
                <div className="text-gray-400 text-base">Meist innerhalb von 1-2 Wochen</div>
              </div>
            </div>
            <div className="hidden sm:block w-px h-16 bg-gray-700"></div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center">
                <MessageSquare className="text-accent" size={32} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-2xl">Persönliche Beratung</div>
                <div className="text-gray-400 text-base">Individuell auf Ihre Bedürfnisse</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
