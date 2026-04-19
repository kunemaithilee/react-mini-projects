import React, { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";

function App() {
  const { theme, setLightTheme, setDarkTheme } = useContext(ThemeContext);

  // 1. Dynamic Styles
  const styles = {
    backgroundColor: theme === "light" ? "white" : "black",
    color: theme === "light" ? "black" : "white",
    height: "100vh",
    textAlign: "center",
    paddingTop: "50px",
    transition: "all 0.5s ease"
  };

  return (
    <div style={styles}>
      <h1>Multi Theme App</h1>

      <h2>{theme === "light" ? "🌞 Light Mode" : "🌙 Dark Mode"}</h2>

      {/* 2. Buttons */}
      <button onClick={setLightTheme}>Light Mode</button>
      <button onClick={setDarkTheme}>Dark Mode</button>
    </div>
  );
}

export default App;