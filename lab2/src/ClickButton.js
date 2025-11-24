import { useState } from "react";

export default function ClickButton() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h3>this is on click button whixh is clicked {count} number of times</h3>
      <button onClick={() => setCount(count + 1)}>click me</button>
    </div>
  );
}
