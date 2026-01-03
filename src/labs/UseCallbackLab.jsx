import { useCallback, useState } from "react";

function SubmitButton({ onSubmit }) {
  console.log("SubmitButton rendered");
  return (
    <button onClick={onSubmit}>
      Submit Form
    </button>
  );
}

function UseCallbackLab() {
  const [name, setName] = useState("");
  const [count, setCount] = useState(0);

  const handleSubmit = useCallback(() => {
    alert(`Form submitted by ${name || "Anonymous"}`);
  }, [name]);

  return (
    <div className="lab-card">
      <h3>useCallback</h3>

      <p>
        useCallback memoizes functions to avoid unnecessary re-renders
        of child components.
      </p>
      <br/>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <SubmitButton onSubmit={handleSubmit} />

      <br /><br />

      <button onClick={() => setCount(count + 1)}>
        Increment Count ({count})
      </button>
    </div>
  );
}

export default UseCallbackLab;
