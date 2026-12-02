import React from "react";
import UserProvider from "./cours/contexts/UserContext";
import ThemeProvider from "./cours/contexts/ThemeContext";
import Formulaire from "./cours/components/Formulaire";
import ListUtilisateur from "./cours/components/ListUtilisateur";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Coffre from "./coffre/components/Coffre";

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        <ThemeProvider>
          {/* <Formulaire />
          <ListUtilisateur /> */}
          <Routes>
            <Route path="/" element={<Formulaire />} />
            <Route path="/liste" element={<ListUtilisateur />} />
            <Route path="/coffre" element={<Coffre />} />
          </Routes>
        </ThemeProvider>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
