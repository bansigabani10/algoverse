
import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        backgroundColor: "#0f172a",
      }}
    >
      <h2 style={{ color: "#38bdf8" }}>
        AlgoVerse
      </h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
       

        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "underline",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Home
        </Link>

        <Link
          to="/quiz"
          style={{
            color: "white",
            textDecoration: "underline",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          Quiz
        </Link>

        <Link
          to="/mcq"
          style={{
            color: "white",
            textDecoration: "underline",
            fontSize: "18px",
            fontWeight: "bold",
          }}
        >
          MCQ Practice
        </Link>



      </div>
    </div>
  )
}

export default Navbar

