import React from "react";
import { BrowserRouter } from "react-router-dom";

import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Starvac from "./components/Starvac";
import MassageAccordion from "./components/MassageAccordion";
import Pricing from "./components/Pricing";
import Contacts from "./components/Contacts";
import { ServiceModalProvider } from "./components/ServiceModal";

function App() {
  return (
    <ServiceModalProvider>
    <div className="container">
      <BrowserRouter>
        <NavBar />
      </BrowserRouter>
      <Hero />
      <About />
      <Starvac />
      <MassageAccordion />
      <Pricing />
      <Contacts />
    </div>
    </ServiceModalProvider>
  );
}

export default App;
