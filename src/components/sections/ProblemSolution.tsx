import { AlertCircle, CheckCircle2, Wrench } from 'lucide-react';

export default function ProblemSolution() {
  const problems = [
    'Kratzer, Risse und Löcher im Boden',
    'Flecken und Verfärbungen',
    'Hoher Pflegeaufwand (besonders Linoleum)',
    'Bodenaustausch = hohe Kosten + Zeitaufwand',
  ];

  const solutions = [
    'Nachhaltige Sanierung statt Austausch',
    'Professionelle Versiegelung',
    'Spart Zeit, Kosten und Ressourcen',
    'Wie neu – ohne Neuverlegung',
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-2 rounded-full mb-6 border border-accent/20">
            <Wrench className="text-accent" size={20} />
            <span className="text-accent font-semibold">Handwerk mit Expertise</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ihr Boden verdient eine zweite Chance
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Professionelle Renovierung statt teurer Austausch
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 shadow-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-red-500/10 rounded-xl flex items-center justify-center border border-red-500/20">
                <AlertCircle className="text-red-400" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-white">Das Problem</h3>
            </div>
            <ul className="space-y-5">
              {problems.map((problem, index) => (
                <li key={index} className="flex items-start gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5 border border-red-500/20">
                    <span className="text-red-400 text-lg font-bold">✗</span>
                  </div>
                  <span className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-accent/50 transition-all duration-300 shadow-xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 bg-accent/10 rounded-xl flex items-center justify-center border border-accent/20">
                <CheckCircle2 className="text-accent" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-white">Die Lösung</h3>
            </div>
            <ul className="space-y-5">
              {solutions.map((solution, index) => (
                <li key={index} className="flex items-start gap-4 group">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 border border-accent/20">
                    <span className="text-accent text-lg font-bold">✓</span>
                  </div>
                  <span className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors">{solution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 text-gray-400">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            <span className="text-sm uppercase tracking-wider font-medium">Handwerksqualität seit Jahren</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
