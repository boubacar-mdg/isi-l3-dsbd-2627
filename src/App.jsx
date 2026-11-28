import React from "react";
import Formulaire from "./components/Formulaire";
import ThemeProvider from "./contexts/ThemeContext";
import ListUtilisateur from "./components/ListUtilisateur";
import UserProvider from "./contexts/UserContext";

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <Formulaire />
        <ListUtilisateur />
      </ThemeProvider>
    </UserProvider>
  );
}

export default App;
