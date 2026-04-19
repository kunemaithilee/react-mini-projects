import { useState } from "react";

function RegistrationForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    let err = {};

    if (!form.firstName) err.firstName = "First name required";
    if (!form.lastName) err.lastName = "Last name required";

    if (!form.email) {
      err.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      err.email = "Invalid email";
    }

    if (!form.password) err.password = "Password required";

    if (form.password !== form.confirmPassword) {
      err.confirmPassword = "Passwords do not match";
    }

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("Registration Successful!");
      setErrors({});
    } else {
      setErrors(validationErrors);
      setSuccess("");
    }
  };

  return (
    <div>
      <h2>User Registration</h2>
      <form onSubmit={handleSubmit}>

        <input placeholder="First Name"
          onChange={(e) => setForm({...form, firstName: e.target.value})}/>
        <p>{errors.firstName}</p>

        <input placeholder="Last Name"
          onChange={(e) => setForm({...form, lastName: e.target.value})}/>
        <p>{errors.lastName}</p>

        <input placeholder="Email"
          onChange={(e) => setForm({...form, email: e.target.value})}/>
        <p>{errors.email}</p>

        <input type="password" placeholder="Password"
          onChange={(e) => setForm({...form, password: e.target.value})}/>
        <p>{errors.password}</p>

        <input type="password" placeholder="Confirm Password"
          onChange={(e) => setForm({...form, confirmPassword: e.target.value})}/>
        <p>{errors.confirmPassword}</p>

        <button type="submit">Register</button>
      </form>

      <h3>{success}</h3>
    </div>
  );
}

export default RegistrationForm;