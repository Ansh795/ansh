
import { useState } from "react";
import {
  BrainCircuit,
  Building2,
  Car,
  Leaf,
  ShieldCheck,
  Zap,
} from "lucide-react";

const modules = [
  {
    name: "AI INTELLIGENCE",
    category: "INTELLIGENCE",
    icon: BrainCircuit,
    description: "Explore AI interfaces, intelligent assistants and decision-support systems.",
    status: "CONCEPT MODULE",
  },
  {
    name: "SMART BUILDINGS",
    category: "INFRASTRUCTURE",
    icon: Building2,
    description: "Discover connected buildings and intelligent infrastructure.",
    status: "CONCEPT MODULE",
  },
  {
    name: "SMART MOBILITY",
    category: "MOBILITY",
    icon: Car,
    description: "Explore future transport networks and mobility concepts.",
    status: "CONCEPT MODULE",
  },
  {
    name: "ENERGY NETWORK",
    category: "ENERGY",
    icon: Zap,
    description: "Visualize energy distribution and efficiency systems.",
    status: "CONCEPT MODULE",
  },
  {
    name: "GREEN ECOSYSTEM",
    category: "ENVIRONMENT",
    icon: Leaf,
    description: "Explore sustainable environments and resource management.",
    status: "CONCEPT MODULE",
  },
  {
    name: "DIGITAL SECURITY",
    category: "SECURITY",
    icon: ShieldCheck,
    description: "Understand security monitoring and connected system protection.",
    status: "CONCEPT MODULE",
  },
];

function Explore() {
  const [filter, setFilter] = useState("ALL");

  const categories = [
    "ALL",
    "INTELLIGENCE",
    "INFRASTRUCTURE",
    "MOBILITY",
    "ENERGY",
    "ENVIRONMENT",
    "SECURITY",
  ];

  const filteredModules =
    filter === "ALL"
      ? modules
      : modules.filter((module) => module.category === filter);

  return (
    <main className="page-content">
      <section className="page-heading">
        <span className="eyebrow">02 / EXPLORE THE ECOSYSTEM</span>
        <h1>CONNECTED <span>MODULES.</span></h1>
        <p>Explore the systems that define the SYNTHCITY concept.</p>
      </section>

      <div className="filter-bar">
        {categories.map((category) => (
          <button
            key={category}
            className={filter === category ? "filter-active" : ""}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="capability-grid explore-grid">
        {filteredModules.map((module) => {
          const Icon = module.icon;

          return (
            <article className="capability-card explore-card" key={module.name}>
              <div className="module-card-top">
                <Icon size={30} />
                <span className="module-status">{module.status}</span>
              </div>
              <h3>{module.name}</h3>
              <p>{module.description}</p>
              <span className="module-category">{module.category}</span>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export default Explore;
