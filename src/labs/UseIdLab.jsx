import { useId, useState } from "react";

function UseIdLab() {
  const id = useId();
  const [selected, setSelected] = useState([]);

  const handleChange = (value) => {
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  return (
    <div className="lab-card">
      <h3>useId</h3>
      <p>
        useId generates unique IDs for accessibility. Here it links labels
        with checkboxes.
      </p><br/>

      <div>
        <input
          type="checkbox"
          id={`${id}-react`}
          onChange={() => handleChange("React")}
        />
        <label htmlFor={`${id}-react`}> React</label>
      </div>

      <div>
        <input
          type="checkbox"
          id={`${id}-vue`}
          onChange={() => handleChange("Vue")}
        />
        <label htmlFor={`${id}-vue`}> Vue</label>
      </div>

      <div>
        <input
          type="checkbox"
          id={`${id}-angular`}
          onChange={() => handleChange("Angular")}
        />
        <label htmlFor={`${id}-angular`}> Angular</label>
      </div>

      <br />

      <strong>Selected:</strong> {selected.join(", ") || "None"}
    </div>
  );
}

export default UseIdLab;
