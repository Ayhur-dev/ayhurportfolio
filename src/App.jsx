import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import CTA from "./components/CTA";
import Footer from "./components/footer";

function App() {
  return (
    <div style={{ backgroundColor: "#0d0d0d" }}>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;