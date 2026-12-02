import React from "react";

function Bouton({ texte = "Cliquer", couleur = "cyan" }) {
  return <button style={{ backgroundColor: couleur }}>{texte}</button>;
}

export default Bouton;
