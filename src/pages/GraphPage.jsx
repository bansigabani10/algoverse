import { useState } from "react"

function GraphPage() {

  // INITIAL NODES
  const [nodes, setNodes] = useState([
    "A",
    "B",
    "C",
    "D",
    "E",
  ])

  const [message, setMessage] =
    useState("Graph Ready")

  const [highlightNode, setHighlightNode] =
    useState(null)

  const [newNode, setNewNode] =
    useState(null)

  const [deletedNode, setDeletedNode] =
    useState(null)

  // LANGUAGE CODE STATES
  const [pythonCode, setPythonCode] =
    useState("")

  const [javaCode, setJavaCode] =
    useState("")

  const [jsCode, setJsCode] =
    useState("")

  const [cCode, setCCode] =
    useState("")

  const [cppCode, setCppCode] =
    useState("")

  // UPDATE ALL LANGUAGE CODES
  const updateCodes = (
    updatedNodes,
    operation
  ) => {

    // PYTHON
    setPythonCode(
`graph = ${JSON.stringify(updatedNodes)}

# ${operation}

print(graph)`
    )

    // JAVA
    setJavaCode(
`String graph[] = {
  ${updatedNodes
    .map(node => `"${node}"`)
    .join(", ")}
};

System.out.println(
  Arrays.toString(graph)
);`
    )

    // JAVASCRIPT
    setJsCode(
`let graph = [
  ${updatedNodes
    .map(node => `"${node}"`)
    .join(", ")}
]

console.log(graph)`
    )

    // C
    setCCode(
`char graph[][10] = {
  ${updatedNodes
    .map(node => `"${node}"`)
    .join(", ")}
};

printf("Graph");`
    )

    // C++
    setCppCode(
`vector<string> graph = {
  ${updatedNodes
    .map(node => `"${node}"`)
    .join(", ")}
};

cout << "Graph";`
    )
  }

  // INSERT NODE
  const insertNode = () => {

    const alphabets =
      "FGHIJKLMNOPQRSTUVWXYZ"

    const randomNode =
      alphabets[
        Math.floor(
          Math.random() * alphabets.length
        )
      ]

    setNewNode(randomNode)

    setMessage(
      `Adding Node ${randomNode}`
    )

    setTimeout(() => {

      const updatedNodes = [
        ...nodes,
        randomNode,
      ]

      setNodes(updatedNodes)

      updateCodes(
        updatedNodes,
        `Inserted ${randomNode}`
      )

      setNewNode(null)

    }, 1000)
  }

  // DELETE NODE
  const deleteNode = () => {

    if (nodes.length === 0) {

      setMessage("Graph Empty")

      return
    }

    const lastNode =
      nodes[nodes.length - 1]

    setDeletedNode(lastNode)

    setMessage(
      `Deleting Node ${lastNode}`
    )

    setTimeout(() => {

      const updatedNodes = [...nodes]

      updatedNodes.pop()

      setNodes(updatedNodes)

      updateCodes(
        updatedNodes,
        `Deleted ${lastNode}`
      )

      setDeletedNode(null)

    }, 1000)
  }

  // SEARCH NODE
  const searchNode = () => {

    const randomIndex =
      Math.floor(Math.random() * nodes.length)

    const node =
      nodes[randomIndex]

    setHighlightNode(node)

    setMessage(
      `Found Node ${node}`
    )

    updateCodes(
      nodes,
      `Searching ${node}`
    )
  }

  // BFS TRAVERSAL
  const bfsTraversal = () => {

    let i = 0

    const interval = setInterval(() => {

      setHighlightNode(nodes[i])

      setMessage(
        `Visiting ${nodes[i]}`
      )

      i++

      if (i >= nodes.length) {

        clearInterval(interval)

        setMessage(
          "Traversal Complete"
        )
      }

    }, 700)
  }

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#111827)",
        color: "white",
        padding: "40px",
        overflow: "hidden",
      }}
    >

      {/* TITLE */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          fontWeight: "bold",
          background:
            "linear-gradient(to right,#38bdf8,#a855f7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Graph Visualizer
      </h1>

      {/* BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "40px",
        }}
      >

        <button onClick={insertNode}>
          Add Node
        </button>

        <button onClick={deleteNode}>
          Delete Node
        </button>

        <button onClick={searchNode}>
          Search Node
        </button>

        <button onClick={bfsTraversal}>
          BFS Traverse
        </button>

      </div>

      {/* MESSAGE */}
      <h2
        style={{
          textAlign: "center",
          marginTop: "30px",
          color: "#facc15",
        }}
      >
        {message}
      </h2>

      {/* INSERT ANIMATION */}
      {newNode !== null && (

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
          }}
        >

          <h2
            style={{
              color: "#22c55e",
            }}
          >
            Adding Node
          </h2>

          <div
            style={{
              width: "90px",
              height: "90px",
              background:
                "linear-gradient(135deg,#22c55e,#16a34a)",
              borderRadius: "50%",
              margin: "20px auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "30px",
              fontWeight: "bold",
              animation:
                "bounce 1s infinite",
            }}
          >
            {newNode}
          </div>

        </div>
      )}

      {/* DELETE ANIMATION */}
      {deletedNode !== null && (

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
          }}
        >

          <h2
            style={{
              color: "#ef4444",
            }}
          >
            Deleting Node
          </h2>

          <div
            style={{
              width: "90px",
              height: "90px",
              background:
                "linear-gradient(135deg,#ef4444,#dc2626)",
              borderRadius: "50%",
              margin: "20px auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "30px",
              fontWeight: "bold",
              animation:
                "shake 0.5s infinite",
            }}
          >
            {deletedNode}
          </div>

        </div>
      )}

      {/* GRAPH VISUAL */}
      <div
        style={{
          marginTop: "100px",
          position: "relative",
          width: "100%",
          height: "700px",
        }}
      >

        {/* SVG LINES */}
        <svg
          width="100%"
          height="700"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >

          {/* ROOT CONNECTIONS */}
          {nodes[1] && (
            <line
              x1="50%"
              y1="70"
              x2="30%"
              y2="250"
              stroke="#38bdf8"
              strokeWidth="4"
            />
          )}

          {nodes[2] && (
            <line
              x1="50%"
              y1="70"
              x2="70%"
              y2="250"
              stroke="#38bdf8"
              strokeWidth="4"
            />
          )}

          {/* LEFT SUBTREE */}
          {nodes[3] && (
            <line
              x1="30%"
              y1="250"
              x2="15%"
              y2="470"
              stroke="#a855f7"
              strokeWidth="4"
            />
          )}

          {nodes[4] && (
            <line
              x1="30%"
              y1="250"
              x2="45%"
              y2="470"
              stroke="#a855f7"
              strokeWidth="4"
            />
          )}

          {/* RIGHT SUBTREE */}
          {nodes[5] && (
            <line
              x1="70%"
              y1="250"
              x2="60%"
              y2="470"
              stroke="#22c55e"
              strokeWidth="4"
            />
          )}

          {nodes[6] && (
            <line
              x1="70%"
              y1="250"
              x2="85%"
              y2="470"
              stroke="#22c55e"
              strokeWidth="4"
            />
          )}

        </svg>

        {/* NODE A */}
        {nodes[0] && (
          <div
            style={{
              ...graphNode,
              top: "20px",
              left: "46%",
              background:
                highlightNode === nodes[0]
                  ? "#facc15"
                  : "linear-gradient(135deg,#38bdf8,#2563eb)",
            }}
          >
            {nodes[0]}
          </div>
        )}

        {/* NODE B */}
        {nodes[1] && (
          <div
            style={{
              ...graphNode,
              top: "200px",
              left: "25%",
              background:
                highlightNode === nodes[1]
                  ? "#facc15"
                  : "linear-gradient(135deg,#22c55e,#16a34a)",
            }}
          >
            {nodes[1]}
          </div>
        )}

        {/* NODE C */}
        {nodes[2] && (
          <div
            style={{
              ...graphNode,
              top: "200px",
              right: "25%",
              background:
                highlightNode === nodes[2]
                  ? "#facc15"
                  : "linear-gradient(135deg,#a855f7,#7e22ce)",
            }}
          >
            {nodes[2]}
          </div>
        )}

        {/* NODE D */}
        {nodes[3] && (
          <div
            style={{
              ...graphNode,
              top: "420px",
              left: "10%",
              background:
                highlightNode === nodes[3]
                  ? "#facc15"
                  : "linear-gradient(135deg,#f97316,#ea580c)",
            }}
          >
            {nodes[3]}
          </div>
        )}

        {/* NODE E */}
        {nodes[4] && (
          <div
            style={{
              ...graphNode,
              top: "420px",
              left: "38%",
              background:
                highlightNode === nodes[4]
                  ? "#facc15"
                  : "linear-gradient(135deg,#ec4899,#db2777)",
            }}
          >
            {nodes[4]}
          </div>
        )}

        {/* NODE F */}
        {nodes[5] && (
          <div
            style={{
              ...graphNode,
              top: "420px",
              right: "38%",
              background:
                highlightNode === nodes[5]
                  ? "#facc15"
                  : "linear-gradient(135deg,#14b8a6,#0f766e)",
            }}
          >
            {nodes[5]}
          </div>
        )}

        {/* NODE G */}
        {nodes[6] && (
          <div
            style={{
              ...graphNode,
              top: "420px",
              right: "10%",
              background:
                highlightNode === nodes[6]
                  ? "#facc15"
                  : "linear-gradient(135deg,#6366f1,#4338ca)",
            }}
          >
            {nodes[6]}
          </div>
        )}

      </div>

      {/* CODE SECTION */}
      <div
        style={{
          marginTop: "120px",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "25px",
        }}
      >

        <div style={codeCard}>
          <h2 style={{ color: "#22c55e" }}>
            Python
          </h2>

          <pre style={codeText}>
{pythonCode}
          </pre>
        </div>

        <div style={codeCard}>
          <h2 style={{ color: "#f97316" }}>
            Java
          </h2>

          <pre style={codeText}>
{javaCode}
          </pre>
        </div>

        <div style={codeCard}>
          <h2 style={{ color: "#38bdf8" }}>
            JavaScript
          </h2>

          <pre style={codeText}>
{jsCode}
          </pre>
        </div>

        <div style={codeCard}>
          <h2 style={{ color: "#facc15" }}>
            C
          </h2>

          <pre style={codeText}>
{cCode}
          </pre>
        </div>

        <div style={codeCard}>
          <h2 style={{ color: "#a855f7" }}>
            C++
          </h2>

          <pre style={codeText}>
{cppCode}
          </pre>
        </div>

      </div>

      {/* STYLE */}
      <style>
        {`

          button {

            padding: 14px 25px;
            border: none;
            border-radius: 14px;
            background:
              linear-gradient(
                135deg,
                #38bdf8,
                #2563eb
              );

            color: white;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.3s;

          }

          button:hover {

            transform:
              translateY(-5px)
              scale(1.05);

            box-shadow:
              0 0 25px
              rgba(56,189,248,0.7);

          }

          @keyframes bounce {

            0% {
              transform: translateY(0px);
            }

            50% {
              transform: translateY(-15px);
            }

            100% {
              transform: translateY(0px);
            }

          }

          @keyframes shake {

            0% {
              transform: translateX(0px);
            }

            25% {
              transform: translateX(-5px);
            }

            50% {
              transform: translateX(5px);
            }

            75% {
              transform: translateX(-5px);
            }

            100% {
              transform: translateX(0px);
            }

          }

          @keyframes pulse {

            0% {
              transform: scale(1);
            }

            50% {
              transform: scale(1.05);
            }

            100% {
              transform: scale(1);
            }

          }

        `}
      </style>

    </div>
  )
}

// GRAPH NODE STYLE
const graphNode = {

  position: "absolute",
  width: "95px",
  height: "95px",
  borderRadius: "50%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "32px",
  fontWeight: "bold",
  color: "white",
  boxShadow:
    "0 0 30px rgba(56,189,248,0.5)",
  animation:
    "pulse 2s infinite",
  transition: "0.5s",

}

// CODE CARD
const codeCard = {

  backgroundColor: "#1e293b",
  padding: "20px",
  borderRadius: "18px",
  boxShadow:
    "0 0 20px rgba(56,189,248,0.15)",

}

// CODE TEXT
const codeText = {

  color: "#cbd5e1",
  fontSize: "15px",
  lineHeight: "28px",

}

export default GraphPage