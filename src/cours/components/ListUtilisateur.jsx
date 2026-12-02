import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../contexts/UserContext";

function ListUtilisateur() {
  const { users, setUsers } = useContext(UserContext);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUtilisateurs = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();

        const newUsers = data.map((item) => {
          return {
            email: item.email,
            prenom: item.name.split(" ")[0],
            nom: item.name.split(" ")[1],
          };
        });

        setUsers(newUsers);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUtilisateurs();
  }, []);

  if (loading) return <p>Chargement...</p>;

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
