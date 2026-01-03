import { createContext, useContext, useState } from "react";


const ThemeContext = createContext();

function ThemeText() {
  const theme = useContext(ThemeContext);

  return (
    <p>
      Selected text: <strong>{theme}</strong>
    </p>
  );
}

function UseContextLab() {
  const [text, setText] = useState("None");

  return (
    <ThemeContext.Provider value={text}>
      <div className="lab-card">
        <h3>useContext</h3>

        <p>
          useContext allows data to be shared without passing props.
        </p>
        <br/>

        <button onClick={() => setText("Welcome")}>
          Welcome
        </button>

        <br /><br />

        <button onClick={() => setText("Thank You")}>
          Thank You
        </button>

        <br /><br />

        <ThemeText />
      </div>
    </ThemeContext.Provider>
  );
}

export default UseContextLab;
