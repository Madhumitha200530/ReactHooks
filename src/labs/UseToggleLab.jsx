import useToggle from "../hooks/useToggle";

function UseToggleLab() {
  const [show, toggleShow] = useToggle(false);

  return (
    <div className="lab-card">
      <h3>useToggle</h3>

      <p>
        useToggle is a custom hook that toggles between true and false.
      </p>
    <br/>
      <button onClick={toggleShow}>
        {show ? "Hide" : "Show"} Message
      </button>

      <br /><br />

      {show && <p>Hello! This text is toggled.</p>}
    </div>
  );
}

export default UseToggleLab;
