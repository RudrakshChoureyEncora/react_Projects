import { useEffect, useState } from "react";

export default function Content({ myNumber }) {
  const [derivedValue, setDerivedValue] = useState(myNumber);

  useEffect(() => {
    console.log("getDerivedStateFromProps");
    if (myNumber !== derivedValue) {
      setDerivedValue(myNumber);
    }
  }, [myNumber, derivedValue]);
  useEffect(() => {
    console.log("Component DID MOUNT");

    return () => {
      console.log("Component WILL UNMOUNT");
    };
  }, []);

  useEffect(() => {
    console.log("Component DID UPDATE");
  }, [derivedValue]);

  return (
    <div>
      <h3>{derivedValue}</h3>
    </div>
  );
}
