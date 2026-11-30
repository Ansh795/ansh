
import { useState } from "react";
import { Activity, Zap, Network, TrendingUp } from "lucide-react";
import StatCard from "../Components/StatCard";

const chartData = {
  Week: [35, 52, 43, 68, 55, 78, 65],
  Month: [48, 62, 56, 73, 68, 86, 77],
  Year: [42, 55, 64, 59, 78, 84, 93],
};

function Analytics() {
  const [period, setPeriod] = useState<"Week" | "Month" | "Year">("Week");

  return (
    <main className="page-content">
      <section className="page-heading">
        <span className="eyebrow">05 / DATA INTELLIGENCE</span>
        <h1>INSIGHTS & <span>ANALYTICS.</span></h1>
        <p>Explore visual representations of the SYNTHCITY demo dataset.</p>
      </section>

      <div className="stats-grid">
        <StatCard title="PERFORMANCE INDEX" value="94.8" description="Illustrative score" icon={TrendingUp} trend="+5.2%" />
        <StatCard title="NETWORK ACTIVITY" value="82%" description="Simulated activity" icon={Network} />
        <StatCard title="ENERGY EFFICIENCY" value="86%" description="Demo indicator" icon={Zap} />
        <StatCard title="SYSTEM ACTIVITY" value="ACTIVE" description="Local demo state" icon={Activity} />
      </div>

      <section className="analytics-panel">
        <div className="panel-heading">
          <div>
            <h2>PERFORMANCE OVERVIEW</h2>
            <p className="muted-text">Illustrative system performance values</p>
          </div>

          <select
            className="period-select"
            value={period}
            onChange={(event) =>
              setPeriod(event.target.value as "Week" | "Month" | "Year")
            }
          >
            <option value="Week">Last 7 periods</option>
            <option value="Month">Monthly view</option>
            <option value="Year">Yearly view</option>
          </select>
        </div>

        <div className="bar-chart">
          {chartData[period].map((value, index) => (
            <div className="chart-column" key={index}>
              <span className="chart-value">{value}</span>
              <div className="chart-track">
                <div
                  className="chart-bar"
                  style={{ height: `${value}%` }}
                />
              </div>
              <span className="chart-label">
                {period === "Week"
                  ? ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"][index]
                  : `P${index + 1}`}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="analytics-panel">
        <div className="panel-heading">
          <h2>RESOURCE DISTRIBUTION</h2>
          <span className="demo-label">SAMPLE DATA</span>
        </div>

        {[
          { label: "Energy", value: 86 },
          { label: "Network", value: 72 },
          { label: "Infrastructure", value: 91 },
          { label: "Mobility", value: 64 },
        ].map((item) => (
          <div className="resource-row" key={item.label}>
            <div className="resource-info">
              <span>{item.label}</span>
              <strong>{item.value}%</strong>
            </div>
            <div className="resource-track">
              <div
                className="resource-fill"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Analytics;
