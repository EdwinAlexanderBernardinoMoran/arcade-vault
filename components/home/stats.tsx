import { Reveal } from "@/components/home/reveal";
import { HOME_STATS } from "@/lib/home";

export function Stats() {
  return (
    <Reveal className="home-stats">
      <div className="stats-inner">
        {HOME_STATS.map(({ value, unit, detail }, index) => (
          <div
            key={unit}
            className="stat-block"
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            <div className="stat-n neon-yellow">{value}</div>
            <div className="stat-u pixel">{unit}</div>
            <div className="stat-s">{detail}</div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
