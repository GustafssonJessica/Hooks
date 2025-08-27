import { useState, type ReactElement } from "react";

export const InputText = (): ReactElement => {
  const [text, setText] = useState("");

  return (
    <>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
      />
      <p> Du skrev {text}</p>
    </>
  );
};
