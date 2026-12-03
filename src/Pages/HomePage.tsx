import React from "react";
import FirstComponent from "../components/Homepage/FirstComponent";
import HeaderComponent from "../components/Homepage/header";
import AppFeatures from "../components/Homepage/AppProvides";
import Feedback from "../components/Homepage/feedback";
import DownlaodApp from "../components/Homepage/downloadApp";
import Footer from "../components/Homepage/footer";
import { useSeo } from "../lib/useSeo";


/**
 * Homepage Component
 * This serves as the main entry point of your app and composes the LandingComponent. here
 */

const Homepage: React.FC = () => {
  useSeo({
    title: "Engineers at AKTU | Notes, Notifications, Internships & Placement Prep",
    description:
      "Engineers at AKTU is the all-in-one companion for AKTU students: semester notes, previous year papers, AKTU notifications & circulars, internships, placement prep and more.",
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Engineers at AKTU",
      url: "https://www.engineersataktu.in",
    },
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderComponent />
      <FirstComponent />
      <AppFeatures/>
       <Feedback />
       <DownlaodApp/>
       <Footer/>
    </div>
  );
};

export default Homepage;
