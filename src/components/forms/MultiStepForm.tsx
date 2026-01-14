import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface MultiStepFormProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  bodenart: string;
  bereich: string;
  probleme: string[];
  flaeche: string;
  zeitraum: string;
  name: string;
  ort: string;
  email: string;
  telefon: string;
  versandOption: 'whatsapp' | 'email' | 'both';
}

export default function MultiStepForm({ isOpen, onClose }: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    bodenart: '',
    bereich: '',
    probleme: [],
    flaeche: '',
    zeitraum: '',
    name: '',
    ort: '',
    email: '',
    telefon: '',
    versandOption: 'whatsapp',
  });

  const totalSteps = 7;

  if (!isOpen) return null;

  const handleOptionClick = (field: keyof FormData, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (currentStep < 6) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    }
  };

  const handleProblemToggle = (problem: string) => {
    const newProbleme = formData.probleme.includes(problem)
      ? formData.probleme.filter((p) => p !== problem)
      : [...formData.probleme, problem];
    setFormData({ ...formData, probleme: newProbleme });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.ort) {
      alert('Bitte füllen Sie Name und Ort/PLZ aus.');
      return;
    }

    const message = `Hallo Olaf, ich möchte eine Bodenrenovierung anfragen.

Bodenart: ${formData.bodenart}
Bereich: ${formData.bereich}
Probleme: ${formData.probleme.join(', ')}
Fläche: ${formData.flaeche}
Zeitraum: ${formData.zeitraum}

Kontaktdaten:
Name: ${formData.name}
Ort/PLZ: ${formData.ort}
${formData.email ? `E-Mail: ${formData.email}` : ''}
${formData.telefon ? `Telefon: ${formData.telefon}` : ''}`;

    const encodedMessage = encodeURIComponent(message);

    if (formData.versandOption === 'whatsapp' || formData.versandOption === 'both') {
      window.open(`https://wa.me/491722656181?text=${encodedMessage}`, '_blank');
    }

    if (formData.versandOption === 'email' || formData.versandOption === 'both') {
      const subject = encodeURIComponent('Anfrage Bodenrenovierung');
      const body = encodeURIComponent(message);
      window.location.href = `mailto:service@diebodenretter.de?subject=${subject}&body=${body}`;
    }

    onClose();
    setCurrentStep(1);
    setFormData({
      bodenart: '',
      bereich: '',
      probleme: [],
      flaeche: '',
      zeitraum: '',
      name: '',
      ort: '',
      email: '',
      telefon: '',
      versandOption: 'whatsapp',
    });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Worum geht's?</h3>
            <div className="grid grid-cols-2 gap-3">
              {['Linoleum', 'PVC/Vinyl', 'Kautschuk', 'Sonstiges'].map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionClick('bodenart', option)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.bodenart === option
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Wo ist der Boden?</h3>
            <div className="grid grid-cols-1 gap-3">
              {['Gewerbe/Objekt', 'Praxis/Gesundheitswesen', 'Privat'].map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionClick('bereich', option)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.bereich === option
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-4">Was ist das Problem?</h3>
            <p className="text-sm text-gray-600 mb-4">Mehrfachauswahl möglich</p>
            <div className="grid grid-cols-1 gap-3">
              {[
                'Kratzer/Risse',
                'Flecken/Verfärbungen',
                'Matt/ergraut',
                'Hygiene/Pflegeaufwand',
                'Sonstiges',
              ].map((option) => (
                <button
                  key={option}
                  onClick={() => handleProblemToggle(option)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    formData.probleme.includes(option)
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            {formData.probleme.length > 0 && (
              <button
                onClick={() => setCurrentStep(4)}
                className="w-full mt-4 bg-accent text-white py-3 rounded-xl font-semibold hover:bg-accent-dark transition-all"
              >
                Weiter
              </button>
            )}
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Fläche grob?</h3>
            <div className="grid grid-cols-2 gap-3">
              {['< 50 m²', '50–200 m²', '200–500 m²', '> 500 m²'].map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionClick('flaeche', option)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.flaeche === option
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Wann soll es passieren?</h3>
            <div className="grid grid-cols-1 gap-3">
              {[
                'So schnell wie möglich',
                'In 2–4 Wochen',
                'In 1–3 Monaten',
                'Nur Beratung',
              ].map((option) => (
                <button
                  key={option}
                  onClick={() => handleOptionClick('zeitraum', option)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    formData.zeitraum === option
                      ? 'border-accent bg-accent/10'
                      : 'border-gray-200 hover:border-accent/50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Ihre Kontaktdaten</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-accent focus:outline-none"
                  placeholder="Ihr Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Ort/PLZ <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.ort}
                  onChange={(e) => setFormData({ ...formData, ort: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-accent focus:outline-none"
                  placeholder="Ihre PLZ oder Stadt"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">E-Mail (optional)</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-accent focus:outline-none"
                  placeholder="ihre@email.de"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Telefon (optional)</label>
                <input
                  type="tel"
                  value={formData.telefon}
                  onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-accent focus:outline-none"
                  placeholder="+49 ..."
                />
              </div>
            </div>
            <button
              onClick={() => setCurrentStep(7)}
              disabled={!formData.name || !formData.ort}
              className="w-full mt-4 bg-accent text-white py-3 rounded-xl font-semibold hover:bg-accent-dark transition-all disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Weiter
            </button>
          </div>
        );

      case 7:
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Wie möchten Sie die Anfrage senden?</h3>
            <div className="space-y-3">
              <label className="flex items-center p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-accent/50 transition-all">
                <input
                  type="radio"
                  name="versandOption"
                  value="whatsapp"
                  checked={formData.versandOption === 'whatsapp'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      versandOption: e.target.value as 'whatsapp' | 'email' | 'both',
                    })
                  }
                  className="mr-3"
                />
                <span>WhatsApp Nachricht erstellen</span>
              </label>
              <label className="flex items-center p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-accent/50 transition-all">
                <input
                  type="radio"
                  name="versandOption"
                  value="email"
                  checked={formData.versandOption === 'email'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      versandOption: e.target.value as 'whatsapp' | 'email' | 'both',
                    })
                  }
                  className="mr-3"
                />
                <span>E-Mail erstellen</span>
              </label>
              <label className="flex items-center p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-accent/50 transition-all">
                <input
                  type="radio"
                  name="versandOption"
                  value="both"
                  checked={formData.versandOption === 'both'}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      versandOption: e.target.value as 'whatsapp' | 'email' | 'both',
                    })
                  }
                  className="mr-3"
                />
                <span>Beides (WhatsApp + E-Mail)</span>
              </label>
            </div>
            <button
              onClick={handleSubmit}
              className="w-full mt-4 bg-accent text-white py-4 rounded-xl font-semibold hover:bg-accent-dark transition-all text-lg"
            >
              Anfrage absenden
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">
                Schritt {currentStep} von {totalSteps}
              </span>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="p-6">{renderStep()}</div>

        {currentStep > 1 && currentStep !== 3 && currentStep !== 6 && currentStep !== 7 && (
          <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6">
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex items-center text-gray-600 hover:text-accent transition-colors"
            >
              <ChevronLeft size={20} />
              <span>Zurück</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
