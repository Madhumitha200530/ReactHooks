import { useState } from "react";
import usePrevious from "../hooks/usePrevious";

function UsePreviousLab() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div className="lab-card">
      <h3>usePrevious</h3>

      <p>Tracks the previous state value.</p>
      <br/>
      <h3>Current: {count}</h3>
      <h4>Previous: {prevCount ?? "None"}</h4>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default UsePreviousLab;
