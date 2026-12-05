import React, { useContext } from "react";
import { KeyboardContext } from "../contexts/KeyboardContext";

function KeyboardNumber({ number }) {
  const { updateSelectedPositions } = useContext(KeyboardContext);
  const selectNumber = (number) => {
    updateSelectedPositions(number);
  };

  return <button onClick={() => selectNumber(number)}>{number}</button>;
}

export default KeyboardNumber;
