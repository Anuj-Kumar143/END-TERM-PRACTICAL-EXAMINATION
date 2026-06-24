import React, { useState } from "react";
import "./App.css";

function App() {
  const [result, setResult] = useState("");

  const largestNum = () => {
    let arr = [];

    for (let i = 1; i <= 5; i++) {
      arr.push(Number(document.getElementById("n" + i).value));
    }

    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
      if (arr[i] > largest) {
        largest = arr[i];
      }
    }
    setResult(largest);
  };

  return (
    <div className="container">
      <h2>Largest of Five Numbers</h2>

      <input id="n1" type="number" placeholder="Enter No. 1" /><br /><br />
      <input id="n2" type="number" placeholder="Enter No. 2" /><br /><br />
      <input id="n3" type="number" placeholder="Enter No. 3" /><br /><br />
      <input id="n4" type="number" placeholder="Enter No. 4" /><br /><br />
      <input id="n5" type="number" placeholder="Enter No. 5" /><br /><br />

      <button onClick={largestNum}>Find the Largest no.</button>

      <h3>Largest Number = {result}</h3>
    </div>
  );
}

export default App;