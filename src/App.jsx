import { useState } from "react";
import Sidebar from "./components/Sidebar";
import MainPanel from "./components/MainPanel";

function App() {
  const [selectedHook, setSelectedHook] = useState("useState");

  return (
    <div className="app">
      <Sidebar
        selectedHook={selectedHook}
        setSelectedHook={setSelectedHook}
      />
      <MainPanel selectedHook={selectedHook} />
    </div>
  );
}

export default App;
