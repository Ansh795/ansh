
import {
  Cpu,
  BrainCircuit,
  Wifi,
  Database,
  Cloud,
  Lock,
} from "lucide-react";

function Technology() {
  const technologies = [
    {
      icon: BrainCircuit,
      title: "ARTIFICIAL INTELLIGENCE",
      description: "Intelligent interfaces, pattern recognition and decision-support concepts.",
    },
    {
      icon: Wifi,
      title: "INTERNET OF THINGS",
      description: "Connected devices and sensor-based infrastructure concepts.",
    },
    {
      icon: Cpu,
      title: "AUTOMATION",
      description: "Automated workflows and intelligent process design.",
    },
    {
      icon: Database,
      title: "DATA INTELLIGENCE",
      description: "Data visualization, analysis and information management.",
    },
    {
      icon: Cloud,
      title: "CLOUD SYSTEMS",
      description: "Connected digital services and scalable computing concepts.",
    },
    {
      icon: Lock,
      title: "CYBERSECURITY",
      description: "Privacy, access management and digital system protection.",
    },
  ];

  return (
    <main className="page-content">
      <section className="page-heading">
        <span className="eyebrow">03 / TECHNOLOGY ENGINE</span>
        <h1>POWERING <span>TOMORROW.</span></h1>
        <p>Discover the technologies behind connected future environments.</p>
      </section>

      <section className="tech-feature">
        <div>
          <span className="eyebrow">THE TECHNOLOGY STACK</span>
          <h2>INTELLIGENCE MEETS INFRASTRUCTURE.</h2>
          <p>
            SYNTHCITY brings together emerging technology concepts
            through a unified digital interface.
          </p>
        </div>
        <div className="tech-core">
          <Cpu size={64} />
          <span>TECH CORE</span>
          <small>CONNECTED TECHNOLOGY</small>
        </div>
      </section>

      <div className="capability-grid">
        {technologies.map((tech) => {
          const Icon = tech.icon;

          return (
            <article className="capability-card" key={tech.title}>
              <Icon size={29} />
              <h3>{tech.title}</h3>
              <p>{tech.description}</p>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export default Technology;
