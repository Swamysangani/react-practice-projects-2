function MessageInput({ text, remaining, warning, handleChange }) {
  return (
    <div>
      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type your message..."
        rows="4"
        cols="40"
      />

      <p>Total Characters: {text.length}</p>
      <p>Remaining Characters: {remaining}</p>

      {warning && <p style={{ color: "red" }}>{warning}</p>}
    </div>
  );
}

export default MessageInput;
