import { Mail, MapPin, Phone, Clock, Send } from 'lucide-react';

interface KontaktProps {
  onCTAClick: () => void;
  showMap: boolean;
}

export default function Kontakt({ onCTAClick, showMap }: KontaktProps) {
  return (
    <section id="kontakt" className="py-24 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-accent/10 px-5 py-2 rounded-full mb-6 border border-accent/20">
            <Send className="text-accent" size={18} />
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Kontakt</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="text-accent">Bereit</span> für Ihren neuen Boden?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Kontaktieren Sie uns für eine unverbindliche Beratung
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl mb-8 border border-gray-700">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center">
                  <Phone className="text-accent" size={28} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-white">Olaf Hennicke</h3>
                  <p className="text-gray-400">Ihr Ansprechpartner</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="group flex items-start gap-4 p-5 rounded-2xl bg-black/20 border border-gray-700 hover:border-accent/50 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="text-accent" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-white mb-2">Telefon</p>
                    <a href="tel:+491722656181" className="text-lg text-accent hover:text-accent-light transition-colors">
                      +49 172 2656181
                    </a>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 rounded-2xl bg-black/20 border border-gray-700 hover:border-accent/50 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="text-accent" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-white mb-2">E-Mail</p>
                    <a
                      href="mailto:service@diebodenretter.de"
                      className="text-lg text-accent hover:text-accent-light transition-colors break-all"
                    >
                      service@diebodenretter.de
                    </a>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 rounded-2xl bg-black/20 border border-gray-700 hover:border-accent/50 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="text-accent" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-white mb-2">Adresse</p>
                    <p className="text-lg text-gray-300 leading-relaxed">
                      Dechant Vogt Straße 21<br />
                      53879 Euskirchen
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 p-5 rounded-2xl bg-black/20 border border-gray-700 hover:border-accent/50 transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Clock className="text-accent" size={24} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-white mb-2">Erreichbarkeit</p>
                    <p className="text-lg text-gray-300">Termine nach Absprache</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onCTAClick}
              className="group relative w-full bg-accent hover:bg-accent-dark text-black px-10 py-6 rounded-2xl text-xl font-bold transition-all duration-300 shadow-2xl hover:shadow-accent/50 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <Send size={24} />
                Jetzt unverbindlich anfragen
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-gray-700 h-[650px]">
            {showMap ? (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2539.7896!2d6.7851!3d50.6603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bf3e5c4c0c0c0d%3A0x1!2sDechant%20Vogt%20Stra%C3%9Fe%2021%2C%2053879%20Euskirchen!5e0!3m2!1sde!2sde!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Standort Die Bodenretter"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                <div className="text-center p-12">
                  <div className="w-24 h-24 bg-accent/20 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-accent/30">
                    <MapPin className="text-accent" size={48} />
                  </div>
                  <p className="text-white text-xl font-bold mb-4">
                    Kartenansicht deaktiviert
                  </p>
                  <p className="text-gray-400 mb-6 leading-relaxed">
                    Um die Karte anzuzeigen, akzeptieren Sie bitte die Cookies in der Cookie-Banner.
                  </p>
                  <div className="inline-block bg-black/30 px-6 py-3 rounded-xl border border-gray-700">
                    <p className="text-gray-300">
                      Dechant Vogt Straße 21<br />
                      53879 Euskirchen
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-gray-900/80 to-gray-800/80 backdrop-blur-sm px-10 py-8 rounded-2xl border border-gray-700">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center">
                <Clock className="text-accent" size={28} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-2xl">24h Rückmeldung</div>
                <div className="text-gray-400">Garantiert schnelle Antwort</div>
              </div>
            </div>
            <div className="hidden sm:block w-px h-16 bg-gray-700"></div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center">
                <Send className="text-accent" size={28} />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-2xl">Kostenlose Beratung</div>
                <div className="text-gray-400">Unverbindlich & kompetent</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
