import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToForm = () => {
    const form = document.getElementById('claim-form');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <img 
              src="https://files.ajobthing.com/assets/landing/a-job-thing-with-tagline.png" 
              alt="AJobThing Logo" 
              className="h-10 w-auto"
            />
          </div>
          
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#why-ajobthing" className="text-slate-600 hover:text-brand-primary font-medium transition-colors">Why AJobThing</a>
            <a href="#how-it-works" className="text-slate-600 hover:text-brand-primary font-medium transition-colors">How it works</a>
            <a href="#faq" className="text-slate-600 hover:text-brand-primary font-medium transition-colors">FAQ</a>
            <button 
              onClick={scrollToForm}
              className="bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white px-6 py-2.5 rounded-full font-bold hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              Claim free ads
            </button>
          </nav>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-500 hover:text-slate-700"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
          <a href="#why-ajobthing" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-primary hover:bg-slate-50" onClick={() => setIsMenuOpen(false)}>Why AJobThing</a>
          <a href="#how-it-works" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-primary hover:bg-slate-50" onClick={() => setIsMenuOpen(false)}>How it works</a>
          <a href="#faq" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-brand-primary hover:bg-slate-50" onClick={() => setIsMenuOpen(false)}>FAQ</a>
          <button 
            onClick={scrollToForm}
            className="w-full text-left block px-3 py-2 rounded-md text-base font-bold text-brand-primary hover:bg-slate-50"
          >
            Claim free ads
          </button>
        </div>
      )}
    </header>
  );
}
