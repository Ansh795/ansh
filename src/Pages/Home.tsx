
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Cpu,
  Network,
  Zap,
} from "lucide-react";
import StatCard from "../Components/StatCard";

function Home() {
  return (
    <main className="page-content">
      <section className="home-hero">
        <div className="hero-grid" />

        <div className="hero-copy">
          <span className="eyebrow">
            <span className="live-dot" />
            THE NEXT GENERATION OF CONNECTED LIVING
          </span>

          <h1>
            DESIGNING
            <br />
            THE <span>FUTURE.</span>
          </h1>

          <p>
            A connected digital ecosystem bringing intelligent
            infrastructure, advanced technology and future living
            into one unified experience.
          </p>

          <div className="hero-actions">
            <Link to="/explore" className="primary-button">
              EXPLORE ECOSYSTEM <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="secondary-button">
              DISCOVER SYNTHCITY
            </Link>
          </div>

          <div className="hero-caption">
            <span>01 / 07</span>
            <span>FUTURE LIVING SYSTEM</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-core">
            <Network size={58} />
            <span>SYNTHCITY</span>
            <small>CONNECTED CORE</small>
          </div>
          <div className="floating-node node-one">AI CORE</div>
          <div className="floating-node node-two">ENERGY GRID</div>
          <div className="floating-node node-three">SMART CITY</div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">SYSTEM OVERVIEW</span>
            <h2>THE DIGITAL ECOSYSTEM</h2>
          </div>
          <span className="demo-label">SAMPLE DATA</span>
        </div>

        <div className="stats-grid">
          <StatCard
            title="CONNECTED SYSTEMS"
            value="128"
            description="Demo infrastructure units"
            icon={Network}
            trend="+12%"
          />
          <StatCard
            title="ENERGY INDEX"
            value="86.4"
            description="Illustrative efficiency score"
            icon={Zap}
            trend="+4.8%"
          />
          <StatCard
            title="AI PROCESSES"
            value="2,408"
            description="Simulated operations"
            icon={BrainCircuit}
          />
          <StatCard
            title="SMART ZONES"
            value="24"
            description="Conceptual city zones"
            icon={Building2}
          />
        </div>
      </section>

      <section className="section-block">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">CORE CAPABILITIES</span>
            <h2>ONE CONNECTED WORLD</h2>
          </div>
          <Link to="/explore" className="text-link">
            VIEW ALL <ArrowRight size={16} />
          </Link>
        </div>

        <div className="capability-grid">
          {[
            {
              icon: BrainCircuit,
              title: "AI INTELLIGENCE",
              text: "Intelligent interfaces and decision-support concepts.",
            },
            {
              icon: Network,
              title: "CONNECTED SYSTEMS",
              text: "A unified view of digital infrastructure.",
            },
            {
              icon: Zap,
              title: "ENERGY SYSTEMS",
              text: "Visualize energy usage and resource efficiency.",
            },
            {
              icon: Cpu,
              title: "SMART TECHNOLOGY",
              text: "Explore automation and emerging technologies.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <article className="capability-card" key={item.title}>
                <Icon size={28} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link to="/explore">EXPLORE MODULE <ArrowRight size={15} /></Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="future-banner">
        <span className="eyebrow">THE SYNTHCITY VISION</span>
        <h2>THE FUTURE IS NOT A PLACE.</h2>
        <h2 className="accent-heading">IT'S A SYSTEM WE BUILD.</h2>
        <Link to="/technology" className="primary-button">
          EXPLORE TECHNOLOGY <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default Home;
