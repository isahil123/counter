import React, { useState } from "react";
import ReactDOM from "react-dom/client";
function Counter() {
  let [count, setcount] = useState(0);

  function increment() {
    count = count + 1;
    setcount(count);

    // document.querySelector("h1").innerHTML = `count is ${count}`;
  }
  function decrement() {
    if (count <= 0) {
      count = 1;
    }
    count = count - 1;
    setcount(count);

    // document.querySelector("h1").innerHTML = `count is ${count}`;
  }
  return (
    <div className="countingbox">
      <div className="inside">
        <div>
          <h1>Count is :{count} </h1>
        </div>
        <div className="but">
          <button onClick={increment}>Increment </button>
          <button onClick={decrement}>Decrement</button>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Counter />);
