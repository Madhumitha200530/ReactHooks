import { useState } from "react";

function UseStateLab() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="lab-card">
      <h3>useState</h3>
      <p>
        useState manages local component state. Here it toggles password
        visibility.
      </p><br/>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
      />

      <br /><br />

      <button onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? "Hide" : "Show"} Password
      </button>
    </div>
  );
}

export default UseStateLab;
