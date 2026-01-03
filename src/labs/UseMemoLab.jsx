import { useMemo, useState } from "react";

const users = [
  "Aarav", "Diya", "Ishaan", "Meera", "Arjun",
  "Anaya", "Kabir", "Saanvi", "Vihaan", "Riya",
  "Karan", "Hema", "Rakesh", "Sneha", "Vikram"
];

function UseMemoLab() {
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  const filteredUsers = useMemo(() => {
    console.log("Filtering users...");
    return users.filter((user) =>
      user.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className={`lab-card ${dark ? "dark" : "light"}`}>
      <h3>useMemo</h3>
      <p>
        useMemo memoizes expensive calculations. Here it memoizes a filtered list.
      </p>
      <br/>

      <input
        type="text"
        placeholder="Search user"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      <button onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>

      <br /><br />

      <ul>
        {filteredUsers.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

export default UseMemoLab;
