import MessageInput from "./components/MessageInput";
import useCharacterCounter from "./hooks/useCharacterCounter";

function App() {
  const limit = 50;

  const { text, remaining, warning, handleChange } =
    useCharacterCounter(limit);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Live Character Counter</h1>

      <MessageInput
        text={text}
        remaining={remaining}
        warning={warning}
        handleChange={handleChange}
      />
    </div>
  );
}

export default App;
