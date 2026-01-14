import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = () => {
    const message = encodeURIComponent(
      'Hallo, ich interessiere mich für eine Bodenrenovierung. Können wir kurz sprechen?'
    );
    window.open(`https://wa.me/491722656181?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="relative">
        {showTooltip && (
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap">
            WhatsApp
          </div>
        )}
        <button
          onClick={handleClick}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center"
          aria-label="WhatsApp kontaktieren"
        >
          <MessageCircle size={28} />
        </button>
      </div>
    </div>
  );
}
