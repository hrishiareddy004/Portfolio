import React from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";
import './App.css';
import Skills from "./Components/Skills";

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Home />
        <About />
        <Projects />
        <Skills/>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;