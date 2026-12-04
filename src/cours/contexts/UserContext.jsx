import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export default function UserProvider({ children }) {
  const [users, setUsers] = useState([
    { prenom: "Fallou", nom: "Lakh", email: "fallou.lakh@gmail.com" },
    { prenom: "Big", nom: "You", email: "big.you@gmail.com" },
    { prenom: "Abass", nom: "Baldé", email: "big.you@gmail.com" },
  ]);

  const [keyboard, setKeyboard] = useState(null);

  function addUser(prenom, nom, email) {
    setUsers([...users, { prenom, nom, email }]);
  }

  return (
    <UserContext.Provider
      value={{ users, addUser, setUsers, setKeyboard, keyboard }}
    >
      {children}
    </UserContext.Provider>
  );
}

export { UserContext };
