import { useState, useRef, useEffect } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);

  const inputRef = useRef(null);
  const historyRef = useRef([]); // stores history without re-render

  // Handle Submit
  const handleSubmit = () => {
    const value = inputRef.current.value.trim();

    if (value !== "") {
      setMessages((prev) => [...prev, value]);

      // Store in ref (no re-render)
      historyRef.current.push(value);

      inputRef.current.value = "";
    }
  };

  // Track Focus (this one updates UI)
  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

  // Focus button
  const focusInput = () => {
    inputRef.current.focus();
  };

  useEffect(() => {
    console.log("Messages updated:", messages);
  }, [messages]);

  return (
    <div style={{ padding: "20px", fontFamily: "serif" }}>
      <h1>Focus Tracker & Message History</h1>

      <input
        type="text"
        placeholder="Type message..."
        ref={inputRef}
        onFocus={handleFocus}
      />

      <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
        Submit
      </button>

      <button onClick={focusInput} style={{ marginLeft: "10px" }}>
        Focus Input
      </button>

      <p style={{ marginTop: "15px" }}>Focus count: {focusCount}</p>

      <h3>Messages:</h3>
      {messages.map((msg, index) => (
        <p key={index}>- {msg}</p>
      ))}

      <h3>
        History in Ref (no re-render): {historyRef.current.join(", ")}
      </h3>
    </div>
  );
}

export default App;
