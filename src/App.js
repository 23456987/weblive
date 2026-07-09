import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="card">
      <h1>🚀 Welcome to My App Poonam</h1>
        <p>Your first React application is running successfully Ramit Ramit .</p>

        <h2>Counter: {count}</h2>

        <button onClick={() => setCount(count + 1)}>
          Click Me
        </button>

        <p className="time">
          Current Time: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}

export default App;
