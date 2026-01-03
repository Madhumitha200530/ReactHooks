const hooks = [
  "useState",
  "useEffect",
  "useRef",
  "useId",
  "useMemo",
  "useCallback",
  "useContext",
  "useReducer",
  "useToggle",
  "useInput",
  "useDebounce",
  "usePrevious",
];

function Sidebar({ selectedHook, setSelectedHook }) {
  return (
    <aside className="sidebar">
      <h2>React Hooks Lab</h2>

      {hooks.map((hook) => (
        <button
          key={hook}
          className={selectedHook === hook ? "active" : ""}
          onClick={() => setSelectedHook(hook)}
        >
          {hook}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;
