import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";
import Content from "./Content";
import ContextHook from "./ContextHook";

function App() {
  // const [data, setData] = useState(10);

  // const setNewNumber = () => {
  //   console.log("set new number method called....");
  //   setData(data + 1);
  // };

  return (
    <div>
      {/* <button onClick={setNewNumber}>INCREMENT</button>
      <Content myNumber={data} /> */}
      <ContextHook />
    </div>
  );
}

export default App;
