import React from "react";
import Bienvenue from "./Bienvenue";
import Bouton from "./Bouton";

function Salutation({ prenom, nom }) {
  return (
    <>
      <Bienvenue />
      <Bienvenue>
        <div>Enfant</div>
      </Bienvenue>
      <div>
        Bonjour {prenom} {nom}
      </div>
      <Bouton couleur="yellow" />
    </>
  );
}

export default Salutation;
