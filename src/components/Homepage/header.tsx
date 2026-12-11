import React from 'react';
import EAALogo from "../../assets/app_logo.png"; // Adjust the path as necessary
import { Link} from "react-router-dom";

/**
 * HeaderComponent
 * A transparent header with a logo on the left.
 */
const HeaderComponent: React.FC = () => {
  
    
  
  return (
   <>
  <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
    <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-4 sm:px-8 md:px-12 lg:px-12">
      {/* Logos */}
      <div>
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="flex items-center"
        >
          <img
            src={EAALogo}
            alt="Engineers at AKTU Logo"
            className="h-8 sm:h-10 w-auto"
            loading="lazy"
          />
          <h1 className="ml-4 text-xl sm:text-xl font-semibold text-[#4A5BFD]">
            Engineers at AKTU
          </h1>
        </Link>
      </div>

      <nav aria-label="Primary" className="flex items-center gap-3 sm:gap-6">
        <Link
          to="/notices"
          className="text-sm sm:text-base font-semibold text-[#4A5BFD] hover:text-[#006AFF] transition-colors"
        >
          AKTU Notices
        </Link>
        <a
          href="https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center rounded-lg bg-[#4A5BFD] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#3a49d1]"
        >
          Download App
        </a>
      </nav>
    </div>
  </header>
</>

  );
};

export default HeaderComponent;
