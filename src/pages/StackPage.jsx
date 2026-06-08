
import { useState } from "react"

function StackPage() {

  // RANDOM STACK
  const generateStack = () => {
    return Array.from(
      { length: 4 },
      () => Math.floor(Math.random() * 100)
    )
  }

  // STATES
  const [stack, setStack] = useState(
    generateStack()
  )

  const [newElement, setNewElement] =
    useState(null)

  const [deletedElement, setDeletedElement] =
    useState(null)

  const [message, setMessage] =
    useState("")

  const [highlightIndex, setHighlightIndex] =
    useState(null)

  const [currentCode, setCurrentCode] =
    useState(`stack = [${stack.join(", ")}]

print(stack)`)

  // UPDATE CODE
  const updateCode = (
    updatedStack,
    operation
  ) => {

    setCurrentCode(`stack = [${updatedStack.join(", ")}]

# ${operation}

print(stack)`)

  }

  // PUSH
  const pushElement = () => {

    const randomNumber =
      Math.floor(Math.random() * 100)

    setNewElement(randomNumber)

    setTimeout(() => {

      const newStack = [
        ...stack,
        randomNumber,
      ]

      setStack(newStack)

      setMessage(
        `Pushed ${randomNumber}`
      )

      updateCode(
        newStack,
        `Push ${randomNumber}`
      )

      setHighlightIndex(
        newStack.length - 1
      )

      setNewElement(null)

    }, 1000)
  }

  // POP
  const popElement = () => {

    if (stack.length === 0) return

    const lastElement =
      stack[stack.length - 1]

    setDeletedElement(lastElement)

    setTimeout(() => {

      const newStack = [...stack]

      newStack.pop()

      setStack(newStack)

      setMessage(
        `Popped ${lastElement}`
      )

      updateCode(
        newStack,
        `Pop ${lastElement}`
      )

      setDeletedElement(null)

    }, 1000)
  }

  // PEEK
  const peekElement = () => {

    if (stack.length === 0) return

    const topIndex =
      stack.length - 1

    setHighlightIndex(topIndex)

    setMessage(
      `Top Element: ${stack[topIndex]}`
    )

    updateCode(
      stack,
      `Peek ${stack[topIndex]}`
    )
  }

  // CLEAR STACK
  const clearStack = () => {

    setStack([])

    setMessage("Stack Cleared")

    updateCode([], "Clear Stack")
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
        position: "relative",
      }}
    >

      {/* BACKGROUND GLOW */}
      <div style={glow1}></div>
      <div style={glow2}></div>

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
        Stack Visualizer
      </h1>

      {/* BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "40px",
        }}
      >

        <button onClick={pushElement}>
          Push
        </button>

        <button onClick={popElement}>
          Pop
        </button>

        <button onClick={peekElement}>
          Peek
        </button>

        <button onClick={clearStack}>
          Clear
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

      {/* PUSH ANIMATION */}
      {newElement !== null && (

        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
          }}
        >

          <h2 style={{ color: "#22c55e" }}>
            Pushing Element
          </h2>

          <div style={pushBox}>
            {newElement}
          </div>

        </div>
      )}

      {/* POP ANIMATION */}
      {deletedElement !== null && (

        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
          }}
        >

          <h2 style={{ color: "#ef4444" }}>
            Popping Element
          </h2>

          <div style={popBox}>
            {deletedElement}
          </div>

        </div>
      )}

      {/* STACK */}
      <div
        style={{
          marginTop: "60px",
          display: "flex",
          flexDirection: "column-reverse",
          alignItems: "center",
          gap: "15px",
        }}
      >

        {stack.map((item, index) => (

          <div
            key={index}
            style={{
              width: "140px",
              height: "70px",
              borderRadius: "16px",
              background:
                highlightIndex === index
                  ? "linear-gradient(135deg,#facc15,#f97316)"
                  : "linear-gradient(135deg,#22c55e,#16a34a)",

              display: "flex",
              justifyContent: "center",
              alignItems: "center",

              fontSize: "28px",
              fontWeight: "bold",

              boxShadow:
                "0 0 20px rgba(34,197,94,0.5)",

              transition: "0.4s",
            }}
          >
            {item}
          </div>

        ))}

      </div>

      {/* CODE SECTION */}
      <div
        style={{
          marginTop: "100px",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(320px,1fr))",
          gap: "25px",
        }}
      >

        {/* PYTHON */}
        <div style={codeCard}>

          <h2 style={{ color: "#22c55e" }}>
            Python
          </h2>

          <pre style={codeText}>
{currentCode}
          </pre>

        </div>

        {/* JAVA */}
        <div style={codeCard}>

          <h2 style={{ color: "#f97316" }}>
            Java
          </h2>

          <pre style={codeText}>
{`Stack<Integer> stack = new Stack<>();

stack.push(10);

stack.pop();

System.out.println(stack);`}
          </pre>

        </div>

        {/* JAVASCRIPT */}
        <div style={codeCard}>

          <h2 style={{ color: "#38bdf8" }}>
            JavaScript
          </h2>

          <pre style={codeText}>
{`let stack = [${stack.join(", ")}];

stack.push(10);

stack.pop();

console.log(stack);`}
          </pre>

        </div>

        {/* C++ */}
        <div style={codeCard}>

          <h2 style={{ color: "#a855f7" }}>
            C++
          </h2>

          <pre style={codeText}>
{`stack<int> st;

st.push(10);

st.pop();

cout << st.top();`}
          </pre>

        </div>

      </div>

      {/* STYLE */}
      <style>
        {`

          button {

            padding: 14px 24px;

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

            box-shadow:
              0 0 15px
              rgba(34,197,94,0.4);

          }

          button:hover {

            transform:
              translateY(-5px)
              scale(1.05);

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

// GLOW
const glow1 = {

  position: "absolute",

  top: "-150px",

  left: "-150px",

  width: "400px",

  height: "400px",

  background:
    "rgba(34,197,94,0.15)",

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
    "rgba(56,189,248,0.15)",

  borderRadius: "50%",

  filter: "blur(100px)",

}

// PUSH BOX
const pushBox = {

  width: "90px",

  height: "90px",

  margin: "20px auto",

  borderRadius: "20px",

  background:
    "linear-gradient(135deg,#22c55e,#16a34a)",

  display: "flex",

  justifyContent: "center",

  alignItems: "center",

  fontSize: "30px",

  fontWeight: "bold",

  animation:
    "bounce 1s infinite",

}

// POP BOX
const popBox = {

  width: "90px",

  height: "90px",

  margin: "20px auto",

  borderRadius: "20px",

  background:
    "linear-gradient(135deg,#ef4444,#dc2626)",

  display: "flex",

  justifyContent: "center",

  alignItems: "center",

  fontSize: "30px",

  fontWeight: "bold",

  animation:
    "shake 0.5s infinite",

}

// CODE CARD
const codeCard = {

  background:
    "rgba(255,255,255,0.05)",

  padding: "25px",

  borderRadius: "20px",

  backdropFilter: "blur(10px)",

  border:
    "1px solid rgba(255,255,255,0.1)",

}

// CODE TEXT
const codeText = {

  color: "#cbd5e1",

  lineHeight: "30px",

}

export default StackPage

