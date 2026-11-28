import React from "react";
import Formulaire from "./components/Formulaire";
import ThemeProvider from "./contexts/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <Formulaire />
    </ThemeProvider>
  );
}

export default App;
