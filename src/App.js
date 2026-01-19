import logo from "./logo.svg";
import "./App.css";
import ThemeContext from "./ThemeContext";
import { useEffect, useState } from "react";
import ThemeButton from "./ThemeButton";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(()=>{
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme])
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className="app">
      <h1>Theme Switcher App</h1>
      <ThemeButton/>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
