import {
  DollarSign,
  Clock,
  TrendingUp,
  Calendar,
  Leaf,
  Droplet,
  Zap,
  Heart,
  Shield,
  Sparkles,
} from 'lucide-react';

export default function Vorteile() {
  const advantages = [
    { icon: DollarSign, title: 'Kostenersparnis', description: 'Günstiger als Neuverlegung', color: 'from-green-500/20 to-emerald-500/5' },
    { icon: Clock, title: 'Keine Ausfallzeiten', description: 'Betrieb läuft weiter', color: 'from-blue-500/20 to-cyan-500/5' },
    { icon: TrendingUp, title: 'Optische Aufwertung', description: 'Wie neu aussehen', color: 'from-accent/20 to-yellow-500/5' },
    { icon: Calendar, title: 'Längere Nutzungsdauer', description: 'Jahre mehr Lebensdauer', color: 'from-purple-500/20 to-pink-500/5' },
    { icon: Leaf, title: 'Nachhaltig', description: 'Müllvermeidung & Ressourcenschonung', color: 'from-green-500/20 to-lime-500/5' },
    { icon: Droplet, title: 'Geringe Wiederanschmutzung', description: 'Versiegelte Oberfläche', color: 'from-blue-500/20 to-indigo-500/5' },
    { icon: Zap, title: 'Schnellere Reinigung', description: 'Weniger Pflegeaufwand', color: 'from-accent/20 to-orange-500/5' },
    { icon: Heart, title: 'Bessere Hygiene', description: 'TRBA 250 konform', color: 'from-red-500/20 to-rose-500/5' },
    { icon: Shield, title: 'Kratzfest', description: 'Durch Spezial-Lack', color: 'from-gray-500/20 to-slate-500/5' },
    { icon: Sparkles, title: 'Chemikalienbeständig', description: 'Desinfektionsmittel sicher', color: 'from-accent/20 to-amber-500/5' },
  ];

  return (
    <section id="vorteile" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-green-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-5 py-2 rounded-full mb-6 border border-accent/20">
            <Sparkles className="text-accent" size={18} />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Ihre Vorteile</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Warum <span className="text-accent">Renovieren</span> statt Erneuern?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            10 überzeugende Gründe für die professionelle Bodenrenovierung
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <div
                key={index}
                className="group relative text-center p-8 rounded-2xl hover:bg-gradient-to-br hover:from-gray-900/80 hover:to-gray-800/80 transition-all duration-500 border border-gray-800 hover:border-accent/50 hover:-translate-y-2 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className={`w-20 h-20 bg-gradient-to-br ${advantage.color} rounded-2xl flex items-center justify-center mx-auto mb-6 border border-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    <Icon className="text-accent group-hover:scale-110 transition-transform duration-300" size={32} />
                  </div>
                  <h3 className="font-bold text-xl text-white mb-3 group-hover:text-accent transition-colors duration-300">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {advantage.description}
                  </p>
                </div>

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm px-8 py-6 rounded-2xl border border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                <Shield className="text-accent" size={24} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-lg">Geprüfte Qualität</div>
                <div className="text-gray-400 text-sm">Nach DIN-Normen zertifiziert</div>
              </div>
            </div>
            <div className="w-px h-12 bg-gray-700"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                <Heart className="text-accent" size={24} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-lg">500+ Projekte</div>
                <div className="text-gray-400 text-sm">Zufriedene Kunden deutschlandweit</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
