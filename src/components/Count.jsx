import React, { useState } from "react";

function Count() {
  const [count, setCount] = useState(0);

  const incrementCount = () => {
    setCount(count + 1);
  };
  return (
    <div>
      Count: {count} <br />
      <button onClick={incrementCount}>Incrementer count</button>
    </div>
  );
}

export default Count;
