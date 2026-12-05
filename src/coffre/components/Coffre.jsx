import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../../cours/contexts/UserContext";
import KeyboardNumber from "./KeyboardNumber";
import { KeyboardContext } from "../contexts/KeyboardContext";

function Coffre() {
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const { setKeyboard, keyboard, unlockSafe } = useContext(KeyboardContext);

  useEffect(() => {
    const fetchKeyboard = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "http://localhost:8080/api/safe/keyboard",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        setKeyboard(data);
      } catch (error) {
        setErreur(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchKeyboard();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {keyboard?.keys?.map((key) => {
        return <KeyboardNumber number={key} />;
      })}{" "}
      <br />
      <button onClick={() => unlockSafe()}>Valider</button>
    </div>
  );
}

export default Coffre;
