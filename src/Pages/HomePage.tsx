import React from "react";
import FirstComponent from "../components/Homepage/FirstComponent";
import HeaderComponent from "../components/Homepage/header";
import StatsBar from "../components/Homepage/StatsBar";
import NoticesSpotlight from "../components/Homepage/NoticesSpotlight";
import AppFeatures from "../components/Homepage/AppProvides";
import JourneyTimeline from "../components/Homepage/JourneyTimeline";
import OfficialLinks from "../components/Homepage/OfficialLinks";
import Community from "../components/Homepage/Community";
import Feedback from "../components/Homepage/feedback";
import DownlaodApp from "../components/Homepage/downloadApp";
import FAQ, { FAQ_ITEMS } from "../components/Homepage/FAQ";
import Sponsorship from "../components/Homepage/Sponsorship";
import Footer from "../components/Homepage/footer";
import { useSeo } from "../lib/useSeo";
import { SITE_URL } from "../lib/seo";

/**
 * Homepage Component
 * This serves as the main entry point of your app and composes the LandingComponent. here
 */

const Homepage: React.FC = () => {
  useSeo({
    title: "Engineers at AKTU | AKTU Notices, Circulars, Notes & Placement Prep",
    description:
      "Engineers at AKTU is the academic and career companion for AKTU students: AI-summarized AKTU notices & circulars, semester notes, Quantums, previous year papers, internships, placement prep and a student community. 10,000+ downloads on Google Play.",
    path: "/",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Engineers at AKTU",
        url: SITE_URL,
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/notices?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Engineers at AKTU",
        url: SITE_URL,
        logo: `${SITE_URL}/app_logo.png`,
        email: "engineersataktu@gmail.com",
        sameAs: [
          "https://www.linkedin.com/in/engineers-at-aktu-aa861a2b9",
          "https://www.instagram.com/engineers_at_aktu",
          "https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu",
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "MobileApplication",
        name: "Engineers at AKTU",
        operatingSystem: "ANDROID",
        applicationCategory: "EducationApplication",
        url: "https://play.google.com/store/apps/details?id=com.bestofluck.engineersataktu",
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  });

  return (
    <div className="eaa-site eaa-home">
      <HeaderComponent />
      <main className="eaa-home-main">
        <FirstComponent />
        <StatsBar />
        <NoticesSpotlight />
        <AppFeatures />
        <JourneyTimeline />
        <OfficialLinks />
        <Community />
        <Feedback />
        <DownlaodApp />
        <FAQ />
        <Sponsorship />
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
