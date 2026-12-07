import React, { useState } from "react";
import { trustData } from "./data/trustData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Achievements from "./components/Achievements";
import Leadership from "./components/Leadership";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [lang, setLang] = useState("hi");
  const content = trustData[lang];

  const toggleLang = () => {
    setLang((prev) => (prev === "hi" ? "en" : "hi"));
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar content={content} lang={lang} toggleLang={toggleLang} />
      <main className="flex-grow">
        <Hero content={content} />
        <Achievements content={content} />
        <Leadership content={content} />
        <ContactSection content={content} />
      </main>
      <Footer content={content} />
    </div>
  );
}
