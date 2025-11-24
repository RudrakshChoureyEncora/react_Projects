import { useState } from "react";

export default function StateTestComponent() {
  const [User, setUser] = useState({
    name: "Default Name",
    age: 9,
    state: "default",
  });

  const [varName, setVarName] = useState("");
  const [varNum, setVarNum] = useState("");

  const [isOn, setFlag] = useState(false);

  const [testArray, setArray] = useState([1, 2, 3]);

  const deleteArrayElements = (valToDelete) => {
    setArray(testArray.filter((item) => item !== valToDelete));
    setVarNum(null);
  };

  return (
    <div>
      <h4>this is another state component</h4>
      <h4>{JSON.stringify(User)}</h4>
      <button
        onClick={() =>
          setUser({ name: "notDefault", age: 10, state: "not default" })
        }
      >
        change the user to not default
      </button>
      <hr />
      <h5> use this to update the name of the user </h5>
      <input
        type="text"
        value={varName}
        onChange={(e) => setVarName(e.target.value)}
        placeholder="enter the name"
      ></input>
      <button onClick={() => setUser({ ...User, name: varName })}>
        update name
      </button>
      <hr />
      <h5> use this to update the age of the user </h5>
      <input
        type="number"
        value={varNum}
        onChange={(e) => setVarNum(e.target.value)}
        placeholder="enter the age"
      ></input>
      <button onClick={() => setUser({ ...User, age: varNum })}>
        update age
      </button>
      <hr />
      <h4>this is the array {testArray}</h4>
      <input
        type="number"
        value={varNum}
        onChange={(e) => setVarNum(e.target.value)}
        placeholder="enter the number to add"
      ></input>
      <button onClick={() => setArray([...testArray, varNum])}>
        add number
      </button>
      <hr />
      <h4>delete number form the array</h4>
      <input
        type="number"
        value={varNum}
        onChange={(e) => setVarNum(e.target.value)}
        placeholder="enter the number to delete"
      ></input>
      <button onClick={() => deleteArrayElements(varNum)}>delete number</button>
    </div>
  );
}
