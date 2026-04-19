import { useState } from "react";

function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      setError("All fields are required");
      setSuccess("");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError("Invalid email");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Appointment Booked Successfully!");
  };

  return (
    <div>
      <h2>Booking Form</h2>
      <form onSubmit={handleSubmit}>

        <input placeholder="Full Name"
          onChange={(e) => setForm({...form, name: e.target.value})}/>

        <input placeholder="Email"
          onChange={(e) => setForm({...form, email: e.target.value})}/>

        <input placeholder="Phone Number"
          onChange={(e) => setForm({...form, phone: e.target.value})}/>

        <input type="date"
          onChange={(e) => setForm({...form, date: e.target.value})}/>

        <input type="time"
          onChange={(e) => setForm({...form, time: e.target.value})}/>

        <button type="submit">Book Appointment</button>
      </form>

      <p>{error}</p>
      <h3>{success}</h3>
    </div>
  );
}

export default BookingForm;