import { useReducer } from "react";

/* Reducer function */
function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    case "reset":
      return 0;
    default:
      return state;
  }
}

function UseReducerLab() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div className="lab-card">
      <h3>useReducer</h3>

      <p>
        useReducer is used for state management when logic is more predictable.
      </p><br/>

      <h2>Count: {count}</h2>

      <button onClick={() => dispatch({ type: "increment" })}>
        Increment
      </button>

      <br /><br />

      <button onClick={() => dispatch({ type: "decrement" })}>
        Decrement
      </button>

      <br /><br />

      <button onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>
    </div>
  );
}

export default UseReducerLab;
