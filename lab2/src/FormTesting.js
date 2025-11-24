import { useState } from "react";

export default function FormTesting() {
  const [formData, setFormData] = useState({
    Name: "rudraksh",
    pass: "",
    email: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    console.log(`${name}: ${value}`);
    setFormData((prevState) => ({
      ...prevState,
      [name]: value, //name is “username” and value is the value entered
    }));
  };

  const onSubmitFunc = (e) => {
    e.preventDefault();

    console.log(
      "form is getting submitted with form data values: " +
        JSON.stringify(formData)
    );
  };

  return (
    <div>
      <h3>in this we will form section</h3>
      <hr />
      <h3>current form data{JSON.stringify(formData)}</h3>
      <hr />
      <h3>handling form data</h3>
      <form onSubmit={onSubmitFunc}>
        <div>
          <label>UserName: </label>
          <input
            type="text"
            name="Name"
            // defaultValue={formData.Name}
            // onChange={onChange}
            // onChangeCapture={onChange}
            onBlur={onChange}
            placeholder="enter the email"
          />
        </div>
        <div>
          <label>Password: </label>
          <input
            type="text"
            name="pass"
            // onChange={onChange}
            onBlur={onChange}
            placeholder="enter the password"
          />
        </div>
        <div>
          <label>Email: </label>
          <input
            type="text"
            name="email"
            // onChange={onChange}
            onBlur={onChange}
            placeholder="enter the email"
          />
        </div>
        <div>
          <input type="submit" />
        </div>
      </form>
    </div>
  );
}
