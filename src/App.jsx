import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import About from "./sections/About";
import Certifications from "./sections/Certifications";
import Skills from "./sections/Skills";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";

import GlobalBackground from "./components/animations/GlobalBackground";

function App() {
  return (
    <div className="site-shell">
      <Navbar />

      <main>
        <Hero />

        <div className="post-hero-area">
          <GlobalBackground />

          <div className="post-hero-content">
            <Projects />
            <About />
            <Certifications />
            <Skills />
            <Journey />
            <Contact />
            <Footer />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
