import React from "react";

function ContactCard(props) {
  return (
    <div style={{
      border: "1px solid black",
      padding: "15px",
      margin: "10px",
      borderRadius: "10px",
      width: "250px",
      backgroundColor: "#f9f9f9"
    }}>
      <h3>{props.name}</h3>
      <p><b>Email:</b> {props.email}</p>
      <p><b>Phone:</b> {props.phone}</p>
      <p><b>Address:</b> {props.address}</p>
    </div>
  );
}

export default ContactCard;