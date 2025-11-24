import { useRef } from "react";

export default function RefTest() {
  const textRef = useRef(null);
  let i = 0;
  setInterval(() => {
    console.log("this is getting called...");
    if (textRef.current) {
      console.log("tag is assigned");
      textRef.current.textContent =
        "this is getting called for " + i++ + " time";
    }
  }, 2000);
  return (
    <div>
      <h1>this is RefTest</h1>
      <p ref={textRef}> this is text controlled by the use ref funct</p>
    </div>
  );
}
