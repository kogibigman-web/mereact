import Sidebar from "../components/sidebar";
import Hero from "../Sections/hero";
import About from "../Sections/about";
import Services from "../Sections/services";
import Resume from "../Sections/resume";
import Contact from "../Sections/contact";

function Home() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <section id="home">
          <Hero />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="services">
          <Services />
        </section>
        <section id="resume">
          <Resume />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </div>
    </div>
  );
}

export default Home;
