
function FeatureCard({ title, desc, color }) {
  return (
    <div
      style={{
        backgroundColor: "#1e293b",
        padding: "30px",
        borderRadius: "15px",
        width: "250px",
        transition: "0.3s",
      }}
    >
      <h2 style={{ color }}>{title}</h2>

      <p>{desc}</p>
    </div>
  )
}

export default FeatureCard

