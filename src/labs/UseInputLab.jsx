import useInput from "../hooks/useInput";

function UseInputLab() {
  const name = useInput("");

  return (
    <div className="lab-card">
      <h3>useInput</h3>

      <p>Custom hook to manage input state.</p><br/>

      <input type="text" placeholder="Enter name" {...name} />

      <br /><br />

      <p>Name: <strong>{name.value}</strong></p>
    </div>
  );
}

export default UseInputLab;
