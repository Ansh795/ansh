
import { Target, Eye, Compass, ShieldCheck } from "lucide-react";

function About() {
  return (
    <main className="page-content">
      <section className="page-heading">
        <span className="eyebrow">01 / OUR IDENTITY</span>
        <h1>ABOUT <span>SYNTHCITY</span></h1>
        <p>
          A vision for connected, intelligent and sustainable future living.
        </p>
      </section>

      <section className="about-intro">
        <div className="about-visual">
          <div className="about-visual-circle">
            <Compass size={65} />
            <span>FUTURE / 001</span>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">OUR VISION</span>
          <h2>REIMAGINING THE WAY WE LIVE.</h2>
          <p>
            SYNTHCITY is a concept platform exploring how intelligent
            systems, digital infrastructure and connected technologies
            can shape future environments.
          </p>
          <p>
            Our goal is to bring complex technology concepts into one
            accessible and interactive digital experience.
          </p>
        </div>
      </section>

      <div className="capability-grid">
        <article className="capability-card">
          <Target size={28} />
          <h3>OUR MISSION</h3>
          <p>Make advanced technology easier to explore and understand.</p>
        </article>

        <article className="capability-card">
          <Eye size={28} />
          <h3>OUR VISION</h3>
          <p>Imagine a more connected and sustainable digital future.</p>
        </article>

        <article className="capability-card">
          <ShieldCheck size={28} />
          <h3>OUR PRINCIPLES</h3>
          <p>Build around clarity, privacy, accessibility and innovation.</p>
        </article>
      </div>
    </main>
  );
}

export default About;
