import { useState } from "react";
import useDebounce from "../hooks/useDebounce";

function UseDebounceLab() {
  const [text, setText] = useState("");
  const debouncedText = useDebounce(text);

  return (
    <div className="lab-card">
      <h3>useDebounce</h3>

      <p>Delays updating the value until typing stops.</p><br/>

      <input
        type="text"
        placeholder="Search..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <p>Debounced Value: <strong>{debouncedText}</strong></p>
    </div>
  );
}

export default UseDebounceLab;
