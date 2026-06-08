import { useState } from "react"

function LinkedListPage() {

  // RANDOM LINKED LIST
  const generateList = () => {
    return Array.from(
      { length: 5 },
      () => Math.floor(Math.random() * 100)
    )
  }

  // STATES
  const [list, setList] = useState(
    generateList()
  )

  const [message, setMessage] =
    useState("")

  const [highlightIndex, setHighlightIndex] =
    useState(null)

  const [newNode, setNewNode] =
    useState(null)

  const [deletedNode, setDeletedNode] =
    useState(null)

  // INSERT NODE
  const insertNode = () => {

    const randomValue =
      Math.floor(Math.random() * 100)

    setNewNode(randomValue)

    setTimeout(() => {

      setList([
        ...list,
        randomValue,
      ])

      setMessage(
        `Inserted Node ${randomValue}`
      )

      setNewNode(null)

    }, 1000)
  }

  // DELETE NODE
  const deleteNode = () => {

    if (list.length === 0) return

    const last =
      list[list.length - 1]

    setDeletedNode(last)

    setTimeout(() => {

      const updated = [...list]

      updated.pop()

      setList(updated)

      setMessage(
        `Deleted Node ${last}`
      )

      setDeletedNode(null)

    }, 1000)
  }

  // SEARCH NODE
  const searchNode = () => {

    const randomIndex =
      Math.floor(Math.random() * list.length)

    setHighlightIndex(randomIndex)

    setMessage(
      `Found Node ${list[randomIndex]}`
    )
  }

  // REVERSE LIST
  const reverseList = () => {

    const reversed =
      [...list].reverse()

    setList(reversed)

    setMessage(
      "Linked List Reversed"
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
        Linked List Visualizer
      </h1>

      {/* BUTTONS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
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

        <button onClick={reverseList}>
          Reverse List
        </button>

      </div>

      {/* MESSAGE */}
      <h2
        style={{
          textAlign: "center",
          color: "#facc15",
          marginTop: "30px",
        }}
      >
        {message}
      </h2>

      {/* INSERT ANIMATION */}
      {newNode !== null && (

        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
          }}
        >

          <h2 style={{ color: "#22c55e" }}>
            Inserting Node
          </h2>

          <div
            style={{
              width: "90px",
              height: "90px",
              background:
                "linear-gradient(135deg,#22c55e,#16a34a)",
              margin: "20px auto",
              borderRadius: "15px",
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
            marginTop: "40px",
          }}
        >

          <h2 style={{ color: "#ef4444" }}>
            Deleting Node
          </h2>

          <div
            style={{
              width: "90px",
              height: "90px",
              background:
                "linear-gradient(135deg,#ef4444,#dc2626)",
              margin: "20px auto",
              borderRadius: "15px",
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

      {/* LINKED LIST */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          marginTop: "70px",
        }}
      >

        {list.map((item, index) => (

          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >

            {/* NODE */}
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "18px",
                background:
                  highlightIndex === index
                    ? "linear-gradient(135deg,#facc15,#f97316)"
                    : "linear-gradient(135deg,#38bdf8,#2563eb)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "30px",
                fontWeight: "bold",
                boxShadow:
                  "0 0 20px rgba(56,189,248,0.5)",
                transition: "0.5s",
              }}
            >
              {item}
            </div>

            {/* ARROW */}
            {index !== list.length - 1 && (

              <div
                style={{
                  fontSize: "45px",
                  margin: "0 15px",
                  color: "#38bdf8",
                  fontWeight: "bold",
                }}
              >
                →
              </div>

            )}

          </div>

        ))}

      </div>

      {/* CODE SECTION */}
      <div
        style={{
          marginTop: "100px",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
        }}
      >

        {/* PYTHON */}
        <div style={cardStyle}>

          <h2 style={{ color: "#22c55e" }}>
            Python
          </h2>

          <pre style={codeStyle}>
{`linked_list = [${list.join(", ")}]

print(linked_list)`}
          </pre>

        </div>

        {/* JAVA */}
        <div style={cardStyle}>

          <h2 style={{ color: "#f97316" }}>
            Java
          </h2>

          <pre style={codeStyle}>
{`LinkedList<Integer> list =
new LinkedList<>();

System.out.println(list);`}
          </pre>

        </div>

        {/* JAVASCRIPT */}
        <div style={cardStyle}>

          <h2 style={{ color: "#38bdf8" }}>
            JavaScript
          </h2>

          <pre style={codeStyle}>
{`let linkedList =
[${list.join(", ")}];

console.log(linkedList);`}
          </pre>

        </div>
        {/* C */}
        <div style={cardStyle}>

        <h2 style={{ color: "#facc15" }}>
            C
        </h2>

        <pre style={codeStyle}>
        {`#include<stdio.h>

        struct Node {

        int data;
        struct Node* next;

        };

        printf("Linked List");`}
        </pre>

        </div>

        {/* C++ */}
        <div style={cardStyle}>

        <h2 style={{ color: "#a855f7" }}>
            C++
        </h2>

        <pre style={codeStyle}>
        {`#include<iostream>
        #include<list>

        using namespace std;

        list<int> linkedList =
        {${list.join(", ")}};

        cout << "Linked List";`}
        </pre>

        </div>

      </div>

      {/* CSS */}
      <style>
        {`

          button {

            padding: 14px 24px;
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
              0 0 20px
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

// CARD STYLE
const cardStyle = {

  background: "#1e293b",
  padding: "20px",
  borderRadius: "20px",
  boxShadow:
    "0 0 20px rgba(56,189,248,0.2)",

}

// CODE STYLE
const codeStyle = {

  color: "#cbd5e1",
  fontSize: "15px",

}

export default LinkedListPage