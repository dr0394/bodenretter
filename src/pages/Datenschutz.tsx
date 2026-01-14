import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Datenschutz() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-accent hover:text-accent-dark mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Zurück zur Startseite</span>
        </button>

        <div className="bg-gray-900 rounded-2xl p-8 md:p-12 shadow-lg border border-gray-800">
          <h1 className="text-4xl font-bold text-white mb-8">Datenschutzerklärung</h1>

          <div className="space-y-6 text-gray-300">
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">1. Datenschutz auf einen Blick</h2>
              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Allgemeine Hinweise</h3>
              <p className="mb-4">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren
                personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene
                Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">2. Verantwortlicher</h2>
              <p>
                Verantwortlich für die Datenverarbeitung auf dieser Website ist:
                <br />
                <br />
                Die Bodenretter UG (haftungsbeschränkt)
                <br />
                Olaf Hennicke
                <br />
                Dechant Vogt Straße 21
                <br />
                53879 Euskirchen
                <br />
                <br />
                E-Mail: service@diebodenretter.de
                <br />
                Telefon: +49 172 2656181
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">3. Datenerfassung auf dieser Website</h2>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Hosting</h3>
              <p className="mb-4">
                Diese Website wird bei DomainFactory gehostet. Der Hoster speichert automatisch
                Informationen in Server-Log-Dateien, die Ihr Browser automatisch übermittelt. Dies
                sind: Browsertyp und Browserversion, verwendetes Betriebssystem, Referrer URL,
                Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse.
              </p>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">CDN und Security (Cloudflare)</h3>
              <p className="mb-4">
                Wir nutzen Cloudflare zur Beschleunigung und Sicherheit unserer Website. Cloudflare
                kann dabei IP-Adressen und weitere technische Informationen verarbeiten. Die
                Verarbeitung erfolgt auf Grundlage unserer berechtigten Interessen an einem sicheren
                und effizienten Webauftritt.
              </p>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Cookies</h3>
              <p className="mb-4">
                Unsere Website verwendet Cookies. Das sind kleine Textdateien, die Ihr Webbrowser
                auf Ihrem Endgerät speichert. Cookies helfen uns dabei, unser Angebot
                nutzerfreundlicher zu gestalten. Einige Cookies sind technisch notwendig, andere
                werden nur mit Ihrer Einwilligung gesetzt.
              </p>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Kontaktformular und Anfragen</h3>
              <p className="mb-4">
                Wenn Sie uns per WhatsApp, E-Mail oder Kontaktformular Anfragen zukommen lassen,
                werden Ihre Angaben inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
                Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
                Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Google Maps</h3>
              <p className="mb-4">
                Diese Website nutzt Google Maps zur Darstellung von Karten. Google Maps wird erst
                nach Ihrer ausdrücklichen Einwilligung (Cookie-Consent) geladen. Dabei können Daten
                an Google in die USA übertragen werden. Anbieter ist die Google Ireland Limited,
                Gordon House, Barrow Street, Dublin 4, Irland.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">4. Ihre Rechte</h2>
              <p className="mb-4">Sie haben folgende Rechte:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Recht auf Auskunft über Ihre gespeicherten Daten</li>
                <li>Recht auf Berichtigung unrichtiger Daten</li>
                <li>Recht auf Löschung Ihrer Daten</li>
                <li>Recht auf Einschränkung der Verarbeitung</li>
                <li>Recht auf Datenübertragbarkeit</li>
                <li>Widerspruchsrecht gegen die Verarbeitung</li>
                <li>Beschwerderecht bei einer Aufsichtsbehörde</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">5. Widerruf der Einwilligung</h2>
              <p>
                Sie können Ihre Einwilligung zur Datenverarbeitung jederzeit widerrufen. Eine
                formlose Mitteilung per E-Mail an uns genügt. Die Rechtmäßigkeit der bis zum
                Widerruf erfolgten Datenverarbeitung bleibt vom Widerruf unberührt.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white mb-3">6. Kontakt bei Datenschutzfragen</h2>
              <p>
                Für Fragen zum Datenschutz wenden Sie sich bitte an:
                <br />
                <br />
                E-Mail: service@diebodenretter.de
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-800">
              <p className="text-sm text-gray-400">
                Stand: Januar 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
