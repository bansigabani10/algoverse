
import { useState } from "react"

function ArrayPage() {

  // RANDOM ARRAY
  const generateRandomArray = () => {
    return Array.from(
      { length: 5 },
      () => Math.floor(Math.random() * 100)
    )
  }

  // STATES
  const [array, setArray] = useState(
    generateRandomArray()
  )

  const [highlightIndex, setHighlightIndex] =
    useState(null)

  const [message, setMessage] =
    useState("Welcome To Array Visualizer")

  const [currentCode, setCurrentCode] =
    useState("")

  // UPDATE CODE
  const updateCode = (
    updatedArray,
    operation
  ) => {

    setCurrentCode(

`# Python
arr = [${updatedArray.join(", ")}]

# ${operation}

print(arr)



// Java
int arr[] = {${updatedArray.join(", ")}};

System.out.println(
 Arrays.toString(arr)
);



// JavaScript
let arr = [${updatedArray.join(", ")}];

console.log(arr);



// C
int arr[] = {
 ${updatedArray.join(", ")}
};

printf("Array");



// C++
vector<int> arr = {
 ${updatedArray.join(", ")}
};

cout << "Array";`

    )
  }

  // INSERT
  const insertElement = () => {

    const randomNumber =
      Math.floor(Math.random() * 100)

    const newArray = [
      ...array,
      randomNumber,
    ]

    setArray(newArray)

    setMessage(
      `Inserted ${randomNumber}`
    )

    updateCode(
      newArray,
      `Inserted ${randomNumber}`
    )
  }

  // DELETE
  const deleteElement = () => {

    if (array.length === 0) return

    const newArray = [...array]

    const deleted =
      newArray.pop()

    setArray(newArray)

    setMessage(
      `Deleted ${deleted}`
    )

    updateCode(
      newArray,
      `Deleted ${deleted}`
    )
  }

  // SEARCH
  const searchElement = () => {

    const randomIndex =
      Math.floor(
        Math.random() * array.length
      )

    setHighlightIndex(randomIndex)

    setMessage(
      `Found ${array[randomIndex]}`
    )

    updateCode(
      array,
      `Searching ${array[randomIndex]}`
    )
  }

  // UPDATE
  const updateElement = () => {

    const randomIndex =
      Math.floor(
        Math.random() * array.length
      )

    const updatedValue =
      Math.floor(Math.random() * 100)

    const newArray = [...array]

    newArray[randomIndex] =
      updatedValue

    setArray(newArray)

    setHighlightIndex(randomIndex)

    setMessage(
      `Updated Index ${randomIndex}`
    )

    updateCode(
      newArray,
      `Updated Index ${randomIndex}`
    )
  }

  // REVERSE
  const reverseArray = () => {

    const reversed =
      [...array].reverse()

    setArray(reversed)

    setMessage("Array Reversed")

    updateCode(
      reversed,
      "Array Reversed"
    )
  }

  // SORT
  const sortArray = () => {

    const sorted =
      [...array].sort((a, b) => a - b)

    setArray(sorted)

    setMessage("Array Sorted")

    updateCode(
      sorted,
      "Array Sorted"
    )
  }

  // MAX
  const findMax = () => {

    const max =
      Math.max(...array)

    const index =
      array.indexOf(max)

    setHighlightIndex(index)

    setMessage(
      `Maximum Element ${max}`
    )

    updateCode(
      array,
      `Maximum Element ${max}`
    )
  }

  // MIN
  const findMin = () => {

    const min =
      Math.min(...array)

    const index =
      array.indexOf(min)

    setHighlightIndex(index)

    setMessage(
      `Minimum Element ${min}`
    )

    updateCode(
      array,
      `Minimum Element ${min}`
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
        position: "relative",
        overflow: "hidden",
      }}
    >

      {/* GLOW BACKGROUND */}
      <div style={glow1}></div>
      <div style={glow2}></div>

      {/* TITLE */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "65px",
          fontWeight: "bold",
          background:
            "linear-gradient(to right,#38bdf8,#a855f7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Array Visualizer
      </h1>

      {/* MESSAGE */}
      <h2
        style={{
          textAlign: "center",
          color: "#facc15",
          marginTop: "20px",
        }}
      >
        {message}
      </h2>

      {/* BUTTONS */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "15px",
          marginTop: "40px",
        }}
      >

        <button onClick={insertElement}>
          Insert
        </button>

        <button onClick={deleteElement}>
          Delete
        </button>

        <button onClick={searchElement}>
          Search
        </button>

        <button onClick={updateElement}>
          Update
        </button>

        <button onClick={reverseArray}>
          Reverse
        </button>

        <button onClick={sortArray}>
          Sort
        </button>

        <button onClick={findMax}>
          Max
        </button>

        <button onClick={findMin}>
          Min
        </button>

      </div>

      {/* ARRAY */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "70px",
        }}
      >

        {array.map((item, index) => (

          <div
            key={index}
            style={{
              width: "95px",
              height: "95px",
              borderRadius: "20px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "30px",
              fontWeight: "bold",
              background:
                highlightIndex === index
                  ? "linear-gradient(135deg,#facc15,#f97316)"
                  : "linear-gradient(135deg,#38bdf8,#2563eb)",
              boxShadow:
                "0 0 30px rgba(56,189,248,0.5)",
              animation:
                "pulse 2s infinite",
              transition: "0.5s",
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

        <h2
          style={{
            color: "#22c55e",
            marginBottom: "15px",
          }}
        >
          Python
        </h2>

        <pre style={codeText}>
    {`arr = [${array.join(", ")}]

    print(arr)`}
        </pre>

      </div>

      {/* JAVA */}
      <div style={codeCard}>

        <h2
          style={{
            color: "#f97316",
            marginBottom: "15px",
          }}
        >
          Java
        </h2>

        <pre style={codeText}>
    {`int arr[] = {
      ${array.join(", ")}
    };

    System.out.println(
    Arrays.toString(arr)
    );`}
        </pre>

      </div>

      {/* JAVASCRIPT */}
      <div style={codeCard}>

        <h2
          style={{
            color: "#38bdf8",
            marginBottom: "15px",
          }}
        >
          JavaScript
        </h2>

        <pre style={codeText}>
    {`let arr = [
      ${array.join(", ")}
    ];

    console.log(arr);`}
        </pre>

      </div>

      {/* C */}
      <div style={codeCard}>

        <h2
          style={{
            color: "#facc15",
            marginBottom: "15px",
          }}
        >
          C
        </h2>

        <pre style={codeText}>
    {`int arr[] = {
      ${array.join(", ")}
    };

    printf("Array");`}
        </pre>

      </div>

      {/* C++ */}
      <div style={codeCard}>

        <h2
          style={{
            color: "#a855f7",
            marginBottom: "15px",
          }}
        >
          C++
        </h2>

        <pre style={codeText}>
    {`vector<int> arr = {
      ${array.join(", ")}
    };

    cout << "Array";`}
        </pre>

      </div>

    </div>



      {/* STYLE */}
      <style>
        {`

          button {

            padding: 14px 26px;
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

            box-shadow:
              0 0 15px
              rgba(56,189,248,0.5);

          }

          button:hover {

            transform:
              translateY(-5px)
              scale(1.05);

            box-shadow:
              0 0 30px
              rgba(56,189,248,0.9);

          }

          @keyframes pulse {

            0% {
              transform: scale(1);
            }

            50% {
              transform: scale(1.08);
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

// CODE CARD
const codeCard = {

  background:
    "rgba(255,255,255,0.08)",

  backdropFilter: "blur(12px)",

  border:
    "1px solid rgba(255,255,255,0.1)",

  borderRadius: "25px",

  padding: "25px",

  boxShadow:
    "0 0 25px rgba(56,189,248,0.2)",

}

// CODE TEXT
const codeText = {

  color: "#cbd5e1",

  fontSize: "17px",

  lineHeight: "30px",

  overflowX: "auto",

}

// GLOW EFFECTS
const glow1 = {

  position: "absolute",

  top: "-120px",

  left: "-120px",

  width: "350px",

  height: "350px",

  background:
    "rgba(56,189,248,0.15)",

  borderRadius: "50%",

  filter: "blur(90px)",

}

const glow2 = {

  position: "absolute",

  bottom: "-120px",

  right: "-120px",

  width: "350px",

  height: "350px",

  background:
    "rgba(168,85,247,0.15)",

  borderRadius: "50%",

  filter: "blur(90px)",

}

export default ArrayPage

