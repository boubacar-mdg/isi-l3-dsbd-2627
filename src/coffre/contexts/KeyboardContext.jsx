import { createContext, useContext, useState } from "react";

const KeyboardContext = createContext();

export default function KeyboardProvider({ children }) {
  const [keyboard, setKeyboard] = useState(null);
  const [selectedPositions, setSelectedPositions] = useState([]);
  const [unlockingSafe, setUnlockingSafe] = useState(false);
  const [error, setError] = useState(null);

  const updateSelectedPositions = (number) => {
    if (selectedPositions.length == 4) {
      alert("Vous ne pouvez saisir plus de 4 chiffres");
      return;
    }

    const getPosition = keyboard.keys.indexOf(number);
    console.log(getPosition);
    setSelectedPositions([...selectedPositions, getPosition]);
  };

  const unlockSafe = async () => {
    console.log(selectedPositions);

    try {
      setUnlockingSafe(true);

      const requestBody = {
        safeId: "default",
        keyboardId: keyboard.keyboardId,
        positions: selectedPositions,
        code: "1234",
      };

      const response = await fetch("http://localhost:8080/api/safe/unlock", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
    } catch (error) {
      setError(error.message);
    } finally {
      setUnlockingSafe(false);
    }
  };

  return (
    <KeyboardContext.Provider
      value={{
        setKeyboard,
        keyboard,
        updateSelectedPositions,
        selectedPositions,
        unlockSafe,
      }}
    >
      {children}
    </KeyboardContext.Provider>
  );
}

export { KeyboardContext };
