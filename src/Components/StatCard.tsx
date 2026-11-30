
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  trend?: string;
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
}: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span>{title}</span>
        <div className="stat-icon">
          <Icon size={21} />
        </div>
      </div>

      <h3>{value}</h3>

      <div className="stat-card-bottom">
        <span className="stat-description">{description}</span>
        {trend && <span className="stat-trend">{trend}</span>}
      </div>
    </article>
  );
}

export default StatCard;
