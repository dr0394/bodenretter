import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Welche Böden renoviert ihr?',
      answer:
        'Wir renovieren alle elastischen Bodenbeläge: Linoleum, PVC, Vinyl, LVT, Designplanken und Kautschuk. Sowohl im gewerblichen als auch im privaten Bereich.',
    },
    {
      question: 'Wie lange dauert die Sanierung?',
      answer:
        'Je nach Größe und Zustand des Bodens zwischen einem Tag und einer Woche. Kleinere Flächen bis 200 m² oft innerhalb von 1-2 Tagen. Wir arbeiten effizient und ohne lange Ausfallzeiten.',
    },
    {
      question: 'Muss der Betrieb schließen?',
      answer:
        'Nein! Wir arbeiten bevorzugt in Ihrer Abwesenheit (z.B. nachts oder am Wochenende), sodass Ihr Betrieb normal weiterlaufen kann. Keine Ausfallzeiten.',
    },
    {
      question: 'Ist das hygienisch und für das Gesundheitswesen geeignet?',
      answer:
        'Ja, absolut! Unsere Beschichtungen erfüllen die Hygienestandards TRBA 250 und bieten Schutz vor MRSA. Sie sind beständig gegen Desinfektionsmittel und erfüllen höchste Anforderungen.',
    },
    {
      question: 'Wie pflege ich den Boden danach?',
      answer:
        'Die Pflege wird deutlich einfacher! Die versiegelte Oberfläche hat eine geringe Wiederanschmutzung und lässt sich schnell und einfach reinigen. Normale Reinigungsmittel sind ausreichend.',
    },
    {
      question: 'Wie läuft die Angebotserstellung?',
      answer:
        'Senden Sie uns eine Anfrage über unser Formular. Wir melden uns zeitnah mit einer ersten Einschätzung. Nach Absprache vereinbaren wir einen Termin zur Besichtigung und erstellen ein detailliertes Angebot.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-5 py-2 rounded-full mb-6 border border-accent/20">
            <HelpCircle className="text-accent" size={18} />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">FAQ</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="text-accent">Häufige</span> Fragen
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Alles, was Sie über unsere Bodenrenovierung wissen müssen
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm rounded-2xl overflow-hidden transition-all duration-300 border ${
                openIndex === index ? 'border-accent/50 shadow-xl shadow-accent/10' : 'border-gray-700 hover:border-gray-600'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    openIndex === index ? 'bg-accent/20 border-2 border-accent/50' : 'bg-gray-800 border-2 border-gray-700'
                  }`}>
                    <span className={`font-bold text-lg ${openIndex === index ? 'text-accent' : 'text-gray-400'}`}>
                      {index + 1}
                    </span>
                  </div>
                  <h3 className={`text-xl font-bold pr-4 transition-colors duration-300 ${
                    openIndex === index ? 'text-accent' : 'text-white group-hover:text-gray-300'
                  }`}>
                    {faq.question}
                  </h3>
                </div>
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  openIndex === index ? 'bg-accent/20 rotate-180' : 'bg-gray-800 group-hover:bg-gray-700'
                }`}>
                  {openIndex === index ? (
                    <ChevronUp className="text-accent" size={20} />
                  ) : (
                    <ChevronDown className="text-gray-400" size={20} />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-8 pb-8 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="pl-16 border-l-2 border-accent/30 ml-6">
                    <p className="text-gray-300 text-lg leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm px-8 py-6 rounded-2xl border border-gray-700">
            <p className="text-gray-400 mb-4">Weitere Fragen?</p>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-black px-6 py-3 rounded-xl font-bold transition-all duration-300 hover:scale-105"
            >
              <HelpCircle size={20} />
              <span>Kontaktieren Sie uns</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
