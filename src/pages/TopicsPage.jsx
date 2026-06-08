
import { Link } from "react-router-dom"

function TopicsPage() {

  const topics = [

    {
      title: "Array",
      path: "/array",
      color: "#38bdf8",
    },

    {
      title: "Stack",
      path: "/stack",
      color: "#22c55e",
    },

    {
      title: "Queue",
      path: "/queue",
      color: "#f97316",
    },

    {
      title: "Linked List",
      path: "/linkedlist",
      color: "#a855f7",
    },

    {
      title: "Tree",
      path: "/tree",
      color: "#facc15",
    },

    {
      title: "Graph",
      path: "/graph",
      color: "#ec4899",
    },

  ]

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#111827)",
        color: "white",
        padding: "60px",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          marginBottom: "60px",
          background:
            "linear-gradient(to right,#38bdf8,#a855f7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        DSA Topics
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "30px",
        }}
      >

        {topics.map((topic, index) => (

          <Link
            key={index}
            to={topic.path}
            style={{
              textDecoration: "none",
            }}
          >

            <div
              style={{
                background:
                  "rgba(255,255,255,0.08)",

                border:
                  `1px solid ${topic.color}`,

                borderRadius: "25px",

                padding: "40px",

                textAlign: "center",

                transition: "0.4s",

                backdropFilter:
                  "blur(10px)",

                boxShadow:
                  `0 0 20px ${topic.color}30`,
              }}

              className="topic-card"
            >

              <h2
                style={{
                  color: topic.color,
                  fontSize: "40px",
                }}
              >
                {topic.title}
              </h2>

            </div>

          </Link>

        ))}

      </div>

      <style>
        {`

          .topic-card:hover {

            transform:
              translateY(-10px)
              scale(1.05);

          }

        `}
      </style>

    </div>
  )
}

export default TopicsPage

