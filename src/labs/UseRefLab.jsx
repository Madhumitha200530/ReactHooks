import { useRef, useState } from "react";

function UseRefLab() {
  const [time, setTime] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const resetTimer = () => {
    stopTimer();
    setTime(0);
  };

  return (
    <div className="lab-card">
      <h3>useRef</h3>
      <p>
        useRef stores mutable values without causing re-renders. Here it stores
        the interval ID for a stopwatch.
      </p><br/>

      <h2>Time: {time}s</h2>

      <button onClick={startTimer}>Start</button>
      <br /><br />
      <button onClick={stopTimer}>Stop</button>
      <br /><br />
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default UseRefLab;
