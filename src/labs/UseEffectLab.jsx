import { useEffect, useState } from "react";

function UseEffectLab() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="lab-card">
      <h3>useEffect</h3>
      <p>
        useEffect is used to perform side effects. Here it listens to window
        resize events.
      </p><br/>

      <h4>Window Width: {width}px</h4>

      <p>Resize the browser window to see the effect.</p>
    </div>
  );
}

export default UseEffectLab;
