import React, { useContext, useState } from "react";
import { UserContext } from "../contexts/UserContext";

function ListUtilisateur() {
  const { users } = useContext(UserContext);
  return (
    <ul>
      {users.map((user) => (
        <li>
          {user.prenom} {user.nom}
        </li>
      ))}
    </ul>
  );
}

export default ListUtilisateur;
