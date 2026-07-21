import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [color, setColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: color,
        minHeight: "100vh",
        textAlign: "center",
        paddingTop: "50px",
        transition: "0.5s",
      }}
    >
      <h1>🚀 Welcome to React</h1>

      <h2>Hello {name || "Friend"} 👋</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "18px",
          borderRadius: "5px",
        }}
      />

      <hr />

      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        ➕ Increase
      </button>

      <button
        onClick={() => setCount(count - 1)}
        style={{ marginLeft: "10px" }}
      >
        ➖ Decrease
      </button>

      <button
        onClick={() => setCount(0)}
        style={{ marginLeft: "10px" }}
      >
        🔄 Reset
      </button>

      <hr />

      <h2>Change Background Color</h2>

      <button onClick={() => setColor("lightblue")}>
        Blue
      </button>

      <button
        onClick={() => setColor("lightgreen")}
        style={{ marginLeft: "10px" }}
      >
        Green
      </button>

      <button
        onClick={() => setColor("lightpink")}
        style={{ marginLeft: "10px" }}
      >
        Pink
      </button>

      <button
        onClick={() => setColor("white")}
        style={{ marginLeft: "10px" }}
      >
        White
      </button>
    </div>
  );
}

export default App;