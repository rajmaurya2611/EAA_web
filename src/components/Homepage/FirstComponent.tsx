import React, { useState } from "react";
import { Link } from "react-router-dom";
import landingImage from "../../assets/Group 30.png";
import defaultBadge from "../../assets/google-play-black.svg";
import hoverBadge from "../../assets/google-play-white.svg";

const playstoreLink =
  "https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu";

const FirstComponent: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="bg-[#ECF7FB] font-montserrat pt-16 pb-12 sm:pt-32 sm:pb-16">
      <div className="relative flex flex-col-reverse md:flex-row items-center md:justify-between max-w-screen-xl mx-auto px-4 sm:px-6 md:px-16 lg:px-0">
        {/* Left: Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-4 sm:space-y-6">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-normal text-[#006AFF] leading-snug">
            Your Entire Engineering Journey.
            <br />
            <span className="font-semibold">One Platform.</span>
          </h1>
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#ACB25C]">
            AKTU notices, notes, Quantums, placements &amp; a student community — in one place.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto md:mx-0">
            Engineers at AKTU is the academic and career companion built for AKTU engineering
            students — from your first semester to your first job offer.
          </p>

          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3">
            <a
              href={playstoreLink}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="inline-block"
            >
              <img
                src={isHovered ? hoverBadge : defaultBadge}
                alt="Get Engineers at AKTU on Google Play"
                loading="eager"
                width={160}
                height={48}
                className="w-32 sm:w-36 md:w-40 transition-transform duration-300 ease-in-out"
              />
            </a>
            <Link
              to="/notices"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#4A5BFD] px-5 py-2.5 text-sm sm:text-base font-semibold text-[#4A5BFD] transition hover:bg-[#4A5BFD] hover:text-white"
            >
              Explore AKTU Notices →
            </Link>
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-500 pt-1">
            Trusted by 10,000+ students on Google Play · Since 2021
          </p>
        </div>

        {/* Right: Image Section */}
        <div className="w-full md:w-3/4 mb-8  md:mb-0 flex justify-center">
          <img
            src={landingImage}
            alt="Engineers at AKTU app showing AKTU notes, notices and placement resources"
            loading="eager"
            fetchPriority="high"
            className="w-3/4 sm:w-full md:w-full max-w-lg md:max-w-2xl transform transition-transform duration-200 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default FirstComponent;
