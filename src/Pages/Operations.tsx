
import { useState } from "react";
import {
  Activity,
  Zap,
  ShieldCheck,
  Network,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react";
import StatCard from "../Components/StatCard";

function Operations() {
  const [systemActive, setSystemActive] = useState(true);
  const [energyLevel, setEnergyLevel] = useState(76);
  const [events, setEvents] = useState<string[]>([
    "SYNTHCITY demo system initialized.",
    "Network monitoring interface loaded.",
    "Energy module connected to demo data.",
  ]);

  const addEvent = (message: string) => {
    setEvents((previous) => [
      `${new Date().toLocaleTimeString()} — ${message}`,
      ...previous,
    ]);
  };

  const resetSystem = () => {
    setSystemActive(true);
    setEnergyLevel(76);
    setEvents(["Demo system reset successfully."]);
  };

  return (
    <main className="page-content">
      <section className="page-heading">
        <span className="eyebrow">04 / CENTRAL OPERATIONS</span>
        <h1>SYSTEM <span>CONTROL.</span></h1>
        <p>Monitor and interact with the SYNTHCITY demonstration system.</p>
      </section>

      <div className="operation-banner">
        <div>
          <span className="eyebrow">MAIN SYSTEM</span>
          <h2>{systemActive ? "SYSTEM OPERATIONAL" : "SYSTEM PAUSED"}</h2>
          <p>
            {systemActive
              ? "Demo environment is running normally."
              : "Demo environment has been paused."}
          </p>
        </div>

        <span className={`status-pill ${systemActive ? "status-good" : "status-warning"}`}>
          <span className="live-dot" />
          {systemActive ? "ACTIVE" : "PAUSED"}
        </span>
      </div>

      <div className="stats-grid">
        <StatCard title="SYSTEM HEALTH" value={systemActive ? "98%" : "—"} description="Illustrative score" icon={Activity} />
        <StatCard title="ENERGY LEVEL" value={`${energyLevel}%`} description="Adjustable demo value" icon={Zap} />
        <StatCard title="SECURITY" value="SECURE" description="Demo indicator only" icon={ShieldCheck} />
        <StatCard title="NETWORK" value={systemActive ? "ONLINE" : "PAUSED"} description="Local interface state" icon={Network} />
      </div>

      <section className="operation-controls">
        <div className="panel-heading">
          <h2>CONTROL PANEL</h2>
          <span className="demo-label">SIMULATION</span>
        </div>

        <div className="control-actions">
          <button
            className="primary-button"
            onClick={() => {
              setSystemActive(!systemActive);
              addEvent(systemActive ? "Demo system paused." : "Demo system resumed.");
            }}
          >
            {systemActive ? <Pause size={17} /> : <Play size={17} />}
            {systemActive ? "PAUSE SYSTEM" : "RESUME SYSTEM"}
          </button>

          <button className="secondary-button" onClick={resetSystem}>
            <RotateCcw size={17} /> RESET DEMO
          </button>
        </div>

        <label className="range-label" htmlFor="energy">
          SIMULATED ENERGY LEVEL: {energyLevel}%
        </label>
        <input
          id="energy"
          className="energy-range"
          type="range"
          min="0"
          max="100"
          value={energyLevel}
          onChange={(event) => {
            setEnergyLevel(Number(event.target.value));
            addEvent(`Energy demo value changed to ${event.target.value}%.`);
          }}
        />
      </section>

      <section className="event-panel">
        <div className="panel-heading">
          <h2>SYSTEM EVENT LOG</h2>
          <span className="demo-label">LOCAL SESSION</span>
        </div>

        {events.map((event, index) => (
          <div className="event-row" key={`${event}-${index}`}>
            <span className="event-dot" />
            <p>{event}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Operations;
