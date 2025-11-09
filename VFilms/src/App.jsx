// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Hero } from "./components/Hero";
import { AboutTeam } from "./components/AboutTeam";
import Services from "./pages/Services";
import TheirStories from "./pages/TheirStories";
import OurStory from "./pages/OurStory";
import Varnan from "./pages/Varnan";
import { AboutUs } from "./components/AboutUs";
import { Portfolio } from "./components/Portfolio";
import { Servicees } from "./components/Servicees";
import { Contact } from "./components/Contact";
import { ServicesFilm } from "./components/ServicesFilm";
import { Navbar } from "./components/Navbar";
import { ServiceBrand} from "./components/ServiceBrand";
import { ServiceArt } from "./components/ServiceArtCul";
function App() {
  return (
    <>
  
    <Router>
      <Navbar/>
      <Routes>

        <Route path="/" element={<Hero />} />
        <Route path="/services/art-production" element={<ServiceArt />} />
        <Route path="/services/brand-production" element={<ServiceBrand />} />
        <Route path="/services/film-production" element={<ServicesFilm />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/servicees" element={<Servicees />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/their-stories" element={<TheirStories />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/varnan" element={<Varnan />} />
        <Route path="/about-team" element={<AboutTeam />} />
      </Routes>
    </Router>
    </>
  );
}

export default App;
