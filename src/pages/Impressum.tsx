import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Impressum() {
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
          <h1 className="text-4xl font-bold text-white mb-8">Impressum</h1>

          <div className="space-y-6 text-gray-300">
            <div>
              <h2 className="text-2xl font-bold text-white mb-3">Angaben gemäß § 5 TMG</h2>
              <p className="leading-relaxed">
                Die Bodenretter UG (haftungsbeschränkt)
                <br />
                Dechant Vogt Straße 21
                <br />
                53879 Euskirchen
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Vertreten durch</h2>
              <p>Olaf Hennicke (Geschäftsführer)</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Kontakt</h2>
              <p>
                E-Mail: service@diebodenretter.de
                <br />
                Telefon: +49 172 2656181
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Registereintrag</h2>
              <p>
                Handelsregister: HRB 29708
                <br />
                Registergericht: Amtsgericht 53111 Bonn
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Umsatzsteuer-ID</h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz:
                <br />
                DE 330403265
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Handwerkskammer</h2>
              <p>
                Eingetragener Handwerksbetrieb
                <br />
                Handwerkskammer Aachen
                <br />
                Betriebsnummer: 3118147
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">Haftungsausschluss</h2>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Haftung für Inhalte</h3>
              <p className="mb-4">
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen
                Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir
                als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte
                fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
                rechtswidrige Tätigkeit hinweisen.
              </p>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Haftung für Links</h3>
              <p className="mb-4">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir
                keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine
                Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige
                Anbieter oder Betreiber der Seiten verantwortlich.
              </p>

              <h3 className="text-lg font-semibold text-white mt-4 mb-2">Urheberrecht</h3>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
                unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
                Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes
                bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
