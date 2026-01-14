import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface CookieBannerProps {
  onAccept: () => void;
  onDecline: () => void;
}

export default function CookieBanner({ onAccept, onDecline }: CookieBannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      setIsVisible(true);
    } else if (consent === 'accepted') {
      onAccept();
    }
  }, [onAccept]);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
    onAccept();
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
    onDecline();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 max-w-md">
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-200">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-bold text-lg">Cookie-Einstellungen</h3>
          <button
            onClick={handleDecline}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        {!showSettings ? (
          <>
            <p className="text-sm text-gray-600 mb-4">
              Wir verwenden Cookies, um Ihnen die beste Erfahrung auf unserer Website zu bieten.
              Einige sind notwendig, andere helfen uns, die Website zu verbessern.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                onClick={handleAccept}
                className="flex-1 bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-xl font-semibold transition-all duration-200"
              >
                Alles akzeptieren
              </button>
              <button
                onClick={handleDecline}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-xl font-semibold transition-all duration-200"
              >
                Alles ablehnen
              </button>
            </div>
            <button
              onClick={() => setShowSettings(true)}
              className="w-full mt-2 text-sm text-gray-600 hover:text-accent transition-colors"
            >
              Einstellungen
            </button>
          </>
        ) : (
          <>
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Notwendige Cookies</span>
                <span className="text-xs text-gray-500">Immer aktiv</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Google Maps</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent"></div>
                </label>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAccept}
                className="flex-1 bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-xl font-semibold transition-all duration-200"
              >
                Speichern
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-xl font-semibold transition-all duration-200"
              >
                Zurück
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
