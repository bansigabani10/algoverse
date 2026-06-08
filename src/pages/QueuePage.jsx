import { useState } from "react"

function QueuePage() {

  // RANDOM QUEUE
  const generateQueue = () => {
    return Array.from(
      { length: 4 },
      () => Math.floor(Math.random() * 100)
    )
  }

  // STATES
  const [queue, setQueue] = useState(
    generateQueue()
  )

  const [message, setMessage] =
    useState("Queue Ready")

  const [highlightIndex, setHighlightIndex] =
    useState(null)

  const [enqueueElement, setEnqueueElement] =
    useState(null)

  const [dequeueElement, setDequeueElement] =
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

  // UPDATE ALL CODES
  const updateCodes = (
    updatedQueue,
    operation
  ) => {

    // PYTHON
    setPythonCode(
`queue = [${updatedQueue.join(", ")}]

# ${operation}

print(queue)`
    )

    // JAVA
    setJavaCode(
`Queue<Integer> queue =
new LinkedList<>();

// ${operation}

System.out.println(queue);`
    )

    // JAVASCRIPT
    setJsCode(
`let queue = [${updatedQueue.join(", ")}]

// ${operation}

console.log(queue)`
    )

    // C
    setCCode(
`int queue[] = {
  ${updatedQueue.join(", ")}
};

// ${operation}

printf("Queue Elements");`
    )

    // C++
    setCppCode(
`queue<int> q;

// ${operation}

cout << "Queue";`
    )
  }

  // ENQUEUE
  const enqueue = () => {

    const randomNumber =
      Math.floor(Math.random() * 100)

    setEnqueueElement(randomNumber)

    setMessage(
      `Enqueue ${randomNumber}`
    )

    setTimeout(() => {

      const newQueue = [
        ...queue,
        randomNumber,
      ]

      setQueue(newQueue)

      updateCodes(
        newQueue,
        `Enqueue ${randomNumber}`
      )

      setEnqueueElement(null)

    }, 1000)
  }

  // DEQUEUE
  const dequeue = () => {

    if (queue.length === 0) {

      setMessage("Queue Empty")

      return
    }

    const firstElement = queue[0]

    setDequeueElement(firstElement)

    setMessage(
      `Dequeue ${firstElement}`
    )

    setTimeout(() => {

      const newQueue =
        queue.slice(1)

      setQueue(newQueue)

      updateCodes(
        newQueue,
        `Dequeue ${firstElement}`
      )

      setDequeueElement(null)

    }, 1000)
  }

  // PEEK
  const peek = () => {

    if (queue.length === 0) {

      setMessage("Queue Empty")

      return
    }

    setHighlightIndex(0)

    setMessage(
      `Front Element = ${queue[0]}`
    )

    updateCodes(
      queue,
      `Peek ${queue[0]}`
    )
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
            "linear-gradient(to right,#38bdf8,#a855f7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Queue Visualizer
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

        <button onClick={enqueue}>
          Enqueue
        </button>

        <button onClick={dequeue}>
          Dequeue
        </button>

        <button onClick={peek}>
          Peek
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

      {/* ENQUEUE ANIMATION */}
      {enqueueElement !== null && (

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
            Enqueue Element
          </h2>

          <div
            style={{
              width: "90px",
              height: "90px",
              background:
                "linear-gradient(135deg,#22c55e,#16a34a)",
              borderRadius: "20px",
              margin: "20px auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "32px",
              fontWeight: "bold",
              animation:
                "bounce 1s infinite",
            }}
          >
            {enqueueElement}
          </div>

        </div>
      )}

      {/* DEQUEUE ANIMATION */}
      {dequeueElement !== null && (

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
            Dequeue Element
          </h2>

          <div
            style={{
              width: "90px",
              height: "90px",
              background:
                "linear-gradient(135deg,#ef4444,#dc2626)",
              borderRadius: "20px",
              margin: "20px auto",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "32px",
              fontWeight: "bold",
              animation:
                "shake 0.5s infinite",
            }}
          >
            {dequeueElement}
          </div>

        </div>
      )}

      {/* QUEUE */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          marginTop: "60px",
          flexWrap: "wrap",
        }}
      >

        {queue.map((item, index) => (

          <div
            key={index}
            style={{
              width: "90px",
              height: "90px",
              background:
                highlightIndex === index
                  ? "linear-gradient(135deg,#facc15,#f97316)"
                  : "linear-gradient(135deg,#38bdf8,#2563eb)",
              borderRadius: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "30px",
              fontWeight: "bold",
              boxShadow:
                "0 0 25px rgba(56,189,248,0.5)",
              transition: "0.5s",
            }}
          >
            {item}
          </div>

        ))}

      </div>

      {/* FRONT / REAR */}
      {queue.length > 0 && (

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "100px",
            marginTop: "25px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >

          <div style={{ color: "#22c55e" }}>
            FRONT ↑
          </div>

          <div style={{ color: "#f97316" }}>
            REAR ↑
          </div>

        </div>
      )}

      {/* CODE SECTION */}
      <div
        style={{
          marginTop: "100px",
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

        `}
      </style>

    </div>
  )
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

export default QueuePage