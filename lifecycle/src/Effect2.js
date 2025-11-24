import { useEffect, useState } from "react";

export default function Effect2({ userId }) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    console.log("effect hook getting called....");
    // DON'T DO THIS - Fetch directly in function body
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [userId]);
  return <div>{user?.name}</div>;
}
