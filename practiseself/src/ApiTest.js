import { useEffect, useState } from "react";
import axios from "axios";

export default function ApiTest(props) {
  const [userfetch, setUser] = useState(null);
  const [useraxios, setUsers] = useState(null);

  useEffect(() => {
    console.log("effect hook getting called....");
    // DON'T DO THIS - Fetch directly in function body
    fetch(`https://jsonplaceholder.typicode.com/todos/${props.id}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [props.id]);

  useEffect(() => {
    // Fetch data using Axios
    axios
      .get(`https://jsonplaceholder.typicode.com/todos/${props.id}`)
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data: ", error);
      });
  }, [props.id]);

  return (
    <div>
      <h2>
        this is api testing component{props.textInProp} {props.id}
      </h2>
      <div>
        <h1>this is using fetch</h1>
      </div>
      <div>
        <h3>{JSON.stringify(userfetch)}</h3>
      </div>
      <div>
        <h1>this is using axios</h1>
      </div>
      <div>
        <h3>{JSON.stringify(useraxios)}</h3>
      </div>
    </div>
  );
}
