import React, { useState } from 'react';

/**
 * Composant Header - En-tête de l'application
 */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 shadow-lg">
      <div className="container mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-md">
              <span className="text-2xl sm:text-3xl text-pink-600">❤️</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Story<span className="text-pink-200">Pro</span>
              </h1>
              <p className="text-xs sm:text-sm text-pink-100 font-medium hidden sm:block">
                Trouvez la personne qui vous correspond
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-6">
            <a 
              href="#home" 
              className="px-4 py-2 rounded-lg text-white font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Accueil
            </a>
            <a 
              href="#profiles" 
              className="px-4 py-2 rounded-lg text-white font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Profils
            </a>
            <a 
              href="#how-it-works" 
              className="px-4 py-2 rounded-lg text-white font-medium hover:bg-white/20 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Comment ça marche
            </a>
            <button className="ml-2 lg:ml-4 px-6 py-2 bg-white text-pink-600 font-bold rounded-full hover:bg-pink-50 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
              Connexion
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-4 md:hidden">
            <button className="px-4 py-2 bg-white text-pink-600 font-bold rounded-full text-sm hover:bg-pink-50 transition-all">
              Connexion
            </button>
            <button 
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/20 focus:outline-none transition-colors"
              aria-label="Menu"
            >
              {isMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-slideDown">
            <div className="flex flex-col space-y-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <a 
                href="#home" 
                className="px-4 py-3 rounded-lg text-white font-medium hover:bg-white/20 transition-all duration-300 active:scale-95"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </a>
              <a 
                href="#profils" 
                className="px-4 py-3 rounded-lg text-white font-medium hover:bg-white/20 transition-all duration-300 active:scale-95"
                onClick={() => setIsMenuOpen(false)}
              >
                Profils
              </a>
              <a 
                href="#how-it-works" 
                className="px-4 py-3 rounded-lg text-white font-medium hover:bg-white/20 transition-all duration-300 active:scale-95"
                onClick={() => setIsMenuOpen(false)}
              >
                Comment ça marche
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;