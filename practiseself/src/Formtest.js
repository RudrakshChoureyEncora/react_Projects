import { useState } from "react";

export default function FormTest() {
  const [user, setUser] = useState({
    name: "default",
    lastName: "default",
    remark: "default",
  });

  const onfocusAction = (e) => {
    const { name } = e.target;
    const { value } = e.target;
    console.log(`${name}: ${value}`);
    setUser((prevState) => ({ ...prevState, [name]: value }));
  };
  const onSubmitAction = (e) => {
    e.preventDefault();
    console.log("submiting the form with values" + user);
  };

  return (
    <div>
      <h1>this is form test</h1>
      <hr />
      <hr />
      <form onSubmit={onSubmitAction}>
        <input
          name="name"
          onBlur={onfocusAction}
          placeholder="enter the name"
        />
        <input
          name="lastName"
          onBlur={onfocusAction}
          placeholder="enter the LastName"
        />
        <input
          name="remark"
          onBlur={onfocusAction}
          placeholder="enter the Remark"
        />
        <button type="submit">Update the user</button>
        <hr />
        <p>{JSON.stringify(user)}</p>
      </form>
    </div>
  );
}
