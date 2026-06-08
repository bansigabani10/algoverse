
import { useNavigate } from "react-router-dom"

function HomePage() {

  const navigate = useNavigate()

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#111827)",
        overflow: "hidden",
        position: "relative",
        color: "white",
      }}
    >

      {/* GLOW EFFECT */}
      <div style={glow1}></div>
      <div style={glow2}></div>

      {/* HERO SECTION */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          textAlign: "center",
          padding: "20px",
        }}
      >

        <h1
          style={{
            fontSize: "90px",
            fontWeight: "bold",
            lineHeight: "100px",
            background:
              "linear-gradient(to right,#38bdf8,#a855f7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Learn DSA <br />
          Visually
        </h1>

        <p
          style={{
            marginTop: "30px",
            fontSize: "24px",
            color: "#cbd5e1",
            maxWidth: "800px",
            lineHeight: "40px",
          }}
        >
          Interactive Data Structure &
          Algorithm Learning Platform
          with Beautiful Animations
        </p>

        <button
          onClick={() => navigate("/topics")}
          style={{
            marginTop: "50px",
          }}
        >
          Start Learning
        </button>

      </div>

      {/* STYLE */}
      <style>
        {`

          button {

            padding: 18px 40px;

            border: none;

            border-radius: 16px;

            background:
              linear-gradient(
                135deg,
                #38bdf8,
                #2563eb
              );

            color: white;

            font-size: 20px;

            font-weight: bold;

            cursor: pointer;

            transition: 0.4s;

            box-shadow:
              0 0 25px
              rgba(56,189,248,0.5);

          }

          button:hover {

            transform:
              translateY(-8px)
              scale(1.08);

            box-shadow:
              0 0 40px
              rgba(56,189,248,0.9);

          }

        `}
      </style>

    </div>
  )
}

// GLOW EFFECTS
const glow1 = {

  position: "absolute",

  top: "-150px",

  left: "-150px",

  width: "400px",

  height: "400px",

  background:
    "rgba(56,189,248,0.15)",

  borderRadius: "50%",

  filter: "blur(100px)",

}

const glow2 = {

  position: "absolute",

  bottom: "-150px",

  right: "-150px",

  width: "400px",

  height: "400px",

  background:
    "rgba(168,85,247,0.15)",

  borderRadius: "50%",

  filter: "blur(100px)",

}

export default HomePage

