import { useState } from "react"

function TreePage() {

  // INITIAL TREE
  const [tree, setTree] = useState([
    50,
    30,
    70,
    20,
    40,
    60,
    80,
  ])

  const [message, setMessage] =
    useState("Binary Tree Ready")

  const [highlightNode, setHighlightNode] =
    useState(null)

  const [newNode, setNewNode] =
    useState(null)

  const [deletedNode, setDeletedNode] =
    useState(null)

  // LANGUAGE CODES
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

  // UPDATE ALL CODES
  const updateCodes = (
    updatedTree,
    operation
  ) => {

    // PYTHON
    setPythonCode(
`tree = [${updatedTree.join(", ")}]

# ${operation}

print(tree)`
    )

    // JAVA
    setJavaCode(
`int tree[] = {
  ${updatedTree.join(", ")}
};

// ${operation}

System.out.println(
  Arrays.toString(tree)
);`
    )

    // JAVASCRIPT
    setJsCode(
`let tree = [
  ${updatedTree.join(", ")}
]

// ${operation}

console.log(tree)`
    )

    // C
    setCCode(
`int tree[] = {
  ${updatedTree.join(", ")}
};

// ${operation}

printf("Tree Nodes");`
    )

    // C++
    setCppCode(
`vector<int> tree = {
  ${updatedTree.join(", ")}
};

// ${operation}

cout << "Tree";`
    )
  }

  // INSERT NODE
  const insertNode = () => {

    const randomNode =
      Math.floor(Math.random() * 100)

    setNewNode(randomNode)

    setMessage(
      `Inserting Node ${randomNode}`
    )

    setTimeout(() => {

      const updatedTree = [
        ...tree,
        randomNode,
      ]

      setTree(updatedTree)

      updateCodes(
        updatedTree,
        `Inserted ${randomNode}`
      )

      setNewNode(null)

    }, 1000)
  }

  // DELETE NODE
  const deleteNode = () => {

    if (tree.length === 0) {

      setMessage("Tree Empty")

      return
    }

    const lastNode =
      tree[tree.length - 1]

    setDeletedNode(lastNode)

    setMessage(
      `Deleting Node ${lastNode}`
    )

    setTimeout(() => {

      const updatedTree = [...tree]

      updatedTree.pop()

      setTree(updatedTree)

      updateCodes(
        updatedTree,
        `Deleted ${lastNode}`
      )

      setDeletedNode(null)

    }, 1000)
  }

  // SEARCH NODE
  const searchNode = () => {

    const randomIndex =
      Math.floor(Math.random() * tree.length)

    const value =
      tree[randomIndex]

    setHighlightNode(value)

    setMessage(
      `Found Node ${value}`
    )

    updateCodes(
      tree,
      `Searching ${value}`
    )
  }

  // TREE TRAVERSAL
  const inorderTraversal = () => {

    let i = 0

    const interval = setInterval(() => {

      setHighlightNode(tree[i])

      setMessage(
        `Visiting ${tree[i]}`
      )

      i++

      if (i >= tree.length) {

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
      }}
    >

      {/* TITLE */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          fontWeight: "bold",
          background:
            "linear-gradient(to right,#22c55e,#38bdf8)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Tree Visualizer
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
          Insert Node
        </button>

        <button onClick={deleteNode}>
          Delete Node
        </button>

        <button onClick={searchNode}>
          Search Node
        </button>

        <button onClick={inorderTraversal}>
          Traverse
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
            Inserting Node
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

      {/* TREE STRUCTURE */}
      <div
        style={{
          marginTop: "80px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "40px",
        }}
      >

        {/* ROOT */}
        <div
          style={{
            ...nodeStyle,
            background:
              highlightNode === tree[0]
                ? "#facc15"
                : "#38bdf8",
          }}
        >
          {tree[0]}
        </div>

        {/* LEVEL 2 */}
        <div
          style={{
            display: "flex",
            gap: "180px",
          }}
        >

          <div
            style={{
              ...nodeStyle,
              background:
                highlightNode === tree[1]
                  ? "#facc15"
                  : "#22c55e",
            }}
          >
            {tree[1]}
          </div>

          <div
            style={{
              ...nodeStyle,
              background:
                highlightNode === tree[2]
                  ? "#facc15"
                  : "#a855f7",
            }}
          >
            {tree[2]}
          </div>

        </div>

        {/* LEVEL 3 */}
        <div
          style={{
            display: "flex",
            gap: "60px",
          }}
        >

          {tree.slice(3).map((item, index) => (

            <div
              key={index}
              style={{
                ...nodeStyle,
                background:
                  highlightNode === item
                    ? "#facc15"
                    : "#2563eb",
              }}
            >
              {item}
            </div>

          ))}

        </div>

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

        {/* PYTHON */}
        <div style={codeCard}>
          <h2 style={{ color: "#22c55e" }}>
            Python
          </h2>

          <pre style={codeText}>
{pythonCode}
          </pre>
        </div>

        {/* JAVA */}
        <div style={codeCard}>
          <h2 style={{ color: "#f97316" }}>
            Java
          </h2>

          <pre style={codeText}>
{javaCode}
          </pre>
        </div>

        {/* JAVASCRIPT */}
        <div style={codeCard}>
          <h2 style={{ color: "#38bdf8" }}>
            JavaScript
          </h2>

          <pre style={codeText}>
{jsCode}
          </pre>
        </div>

        {/* C */}
        <div style={codeCard}>
          <h2 style={{ color: "#facc15" }}>
            C
          </h2>

          <pre style={codeText}>
{cCode}
          </pre>
        </div>

        {/* C++ */}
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
                #22c55e,
                #16a34a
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
              rgba(34,197,94,0.7);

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

        `}
      </style>

    </div>
  )
}

// NODE STYLE
const nodeStyle = {

  width: "90px",
  height: "90px",
  borderRadius: "50%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontSize: "30px",
  fontWeight: "bold",
  color: "white",
  boxShadow:
    "0 0 25px rgba(56,189,248,0.5)",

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

export default TreePage