import UseStateLab from "../labs/UseStateLab";
import UseEffectLab from "../labs/UseEffectLab";
import UseRefLab from "../labs/UseRefLab";
import UseIdLab from "../labs/UseIdLab";
import UseMemoLab from "../labs/UseMemoLab";
import UseCallbackLab from "../labs/UseCallbackLab";
import UseContextLab from "../labs/UseContextLab";
import UseReducerLab from "../labs/UseReducerLab";
import UseToggleLab from "../labs/UseToggleLab";
import UseInputLab from "../labs/UseInputLab";
import UseDebounceLab from "../labs/UseDebounceLab";
import UsePreviousLab from "../labs/UsePreviousLab";


function MainPanel({ selectedHook }) {
  if (selectedHook === "useState") return <UseStateLab />;
  if (selectedHook === "useEffect") return <UseEffectLab />;
  if (selectedHook === "useRef") return <UseRefLab />;
  if (selectedHook === "useId") return <UseIdLab />;
  if (selectedHook === "useMemo") return <UseMemoLab />;
  if (selectedHook === "useCallback") return <UseCallbackLab />;
  if (selectedHook === "useContext") return <UseContextLab />;
  if (selectedHook === "useReducer") return <UseReducerLab />;
  if (selectedHook === "useToggle") return <UseToggleLab />;
  if (selectedHook === "useInput") return <UseInputLab />;
  if (selectedHook === "useDebounce") return <UseDebounceLab />;
  if (selectedHook === "usePrevious") return <UsePreviousLab />;
  return (
    <div className="lab-card">
      <h3>{selectedHook}</h3>
      <p>Lab implementation coming next...</p>
    </div>
  );
}

export default MainPanel;
