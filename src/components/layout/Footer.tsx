export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-900 py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">BR</span>
              </div>
              <h3 className="text-xl font-bold">Die Bodenretter</h3>
            </div>
            <p className="text-gray-600">
              Elastische Böden kostengünstig renovieren
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Kontakt</h4>
            <p className="text-gray-600 mb-2">
              E-Mail: service@diebodenretter.de
            </p>
            <p className="text-gray-600 mb-2">
              Telefon: +49 172 2656181
            </p>
            <p className="text-gray-600">
              Dechant Vogt Straße 21<br />
              53879 Euskirchen
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-gray-900">Rechtliches</h4>
            <div className="space-y-2">
              <a
                href="/impressum"
                className="block text-gray-600 hover:text-accent transition-colors"
              >
                Impressum
              </a>
              <a
                href="/datenschutz"
                className="block text-gray-600 hover:text-accent transition-colors"
              >
                Datenschutz
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Die Bodenretter UG. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
