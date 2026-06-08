
import { useState } from "react"

function Visualizer() {
  const [stack, setStack] = useState([])

  const pushItem = () => {
    const value = Math.floor(Math.random() * 100)

    setStack([...stack, value])
  }

  const popItem = () => {
    const newStack = [...stack]

    newStack.pop()

    setStack(newStack)
  }

  return (
    <div
      style={{
        textAlign: "center",
        color: "white",
        paddingTop: "50px",
      }}
    >
      <h1>Stack Visualizer</h1>

      <button onClick={pushItem}>
        Push
      </button>

      <button
        onClick={popItem}
        style={{
          marginLeft: "20px",
        }}
      >
        Pop
      </button>

      <div
        style={{
          marginTop: "40px",
        }}
      >
        {stack.map((item, index) => (
          <div
            key={index}
            style={{
              width: "120px",
              margin: "10px auto",
              padding: "15px",
              backgroundColor: "#38bdf8",
              borderRadius: "8px",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Visualizer

