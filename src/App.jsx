import { useState } from "react";

function App() {
  const [good, setGood] = useState(0);
  const [average, setAverage] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div className="container">
      <h1>Feedback Collector</h1>
      <div className="buttons">
        <button onClick={() => setGood(good + 1)}>Good</button>
        <button onClick={() => setAverage(average + 1)}>Average</button>
        <button onClick={() => setBad(bad + 1)}>Bad</button>
      </div>

      <h2>Results:</h2>
      <p>Good: {good}</p>
      <p>Average: {average}</p>
      <p>Bad: {bad}</p>
    </div>
  );
}

export default App;
