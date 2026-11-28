import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

function Formulaire() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    console.log(theme);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    alert(nom);
    alert(prenom);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <input
        type="text"
        placeholder="Prenom"
        value={prenom}
        onChange={(e) => setPrenom(e.target.value)}
      />
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />{" "}
      <button type="submit">Soumettre</button>
    </form>
  );
}

export default Formulaire;
