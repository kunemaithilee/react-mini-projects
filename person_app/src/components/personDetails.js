import React from "react";
import { personsData } from "./personsData";

function PersonDetails() {

  // Function to calculate age
  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    let monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Person Details</h2>

      {personsData.map((person, index) => (
        <div
          key={index}
          style={{
            border: "1px solid black",
            margin: "10px",
            padding: "10px",
          }}
        >
          <p><b>Name:</b> {person.name}</p>
          <p><b>DOB:</b> {person.dateOfBirth}</p>
          <p><b>Age:</b> {calculateAge(person.dateOfBirth)}</p>
        </div>
      ))}
    </div>
  );
}

export default PersonDetails;