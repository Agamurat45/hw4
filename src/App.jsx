import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [list, setList] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem("names"));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  const addName = () => {
    const value = name.trim();
    if (value === "") return;
    const updated = [value, ...list];
    setList(updated);
    localStorage.setItem("names", JSON.stringify(updated));
    setName("");
  };

  return (
    <div>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={addName}>Add</button>
      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
