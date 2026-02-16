import { useState, useEffect } from "react";

const useCharacterCounter = (limit) => {
  const [text, setText] = useState("");
  const [remaining, setRemaining] = useState(limit);
  const [warning, setWarning] = useState("");

  useEffect(() => {
    const charactersLeft = limit - text.length;
    setRemaining(charactersLeft);

    if (charactersLeft <= 10 && charactersLeft >= 0) {
      setWarning(`⚠ Only ${charactersLeft} characters remaining`);
    } else {
      setWarning("");
    }
  }, [text, limit]);

  const handleChange = (e) => {
    const input = e.target.value;

    if (input.length <= limit) {
      setText(input);
    }
  };

  return {
    text,
    remaining,
    warning,
    handleChange,
  };
};

export default useCharacterCounter;
