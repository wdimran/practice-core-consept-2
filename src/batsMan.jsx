import { useState } from "react";

export default function BatsMan() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handleSingle = () => {
    const updateRuns = runs + 1;
    setRuns(updateRuns);
  };
  const handleFur = () => {
    const updateRuns = runs + 4;
    setRuns(updateRuns);
  };
  const handleSix = () => {
    const updateSixes = sixes + 1;
    setSixes(updateSixes);
    const updateRuns = runs + 6;
    setRuns(updateRuns);
  };

  const resetScore = () => {
    setRuns(0);
    setSixes(0);
  };

  return (
    <div className="card">
      <h2>BatsMan</h2>
      <h2>
        <span>Score: {runs}</span> , <span>Sixes: {sixes}</span>{" "}
      </h2>
      {runs > 49 && <p>Congratulation Half Sencory </p>}
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFur}>Four - 4</button>
      <button onClick={handleSix}>Six - 6</button>
      <button onClick={resetScore}>Reset Score</button>
    </div>
  );
}
