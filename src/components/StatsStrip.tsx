const stats = [
  { value: "256 × 128", label: "RGB LED matrix" },
  { value: "1090 MHz", label: "ADS-B, decoded on-board" },
  { value: "5 minutes", label: "Wi-Fi setup from your phone" },
  { value: "One-time", label: "purchase, updates for life" },
];

export default function StatsStrip() {
  return (
    <div className="stats">
      {stats.map((stat) => (
        <div className="stat" key={stat.value}>
          <b>{stat.value}</b> {stat.label}
        </div>
      ))}
    </div>
  );
}
