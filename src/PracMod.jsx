import { useState } from "react";
import "./index.css";

function PracMod() {
  const [age, setAge] = useState(0);

  const AgeSetting = () => {
    setAge(age + 1);
  };

  const AgeSettings = () => {
    setAge(age - 1);
  };

  const AgeReset = () => {
    setAge(0);
  };

  return (
    <div className="prac-container">
      <h1>{age}</h1>
      <button onClick={AgeSetting}>Increament</button>
      <button onClick={AgeSettings}>Decreament</button>
      <button onClick={AgeReset}>Reset</button>
    </div>
  );
}

export default PracMod;
