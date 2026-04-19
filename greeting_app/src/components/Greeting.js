import React from "react";

function Greeting() {

  const hour = new Date().getHours();
  let message = "";

  if (hour < 12) {
    message = "Good Morning";
  } else if (hour >= 12 && hour < 18) {
    message = "Good Afternoon";
  } else {
    message = "Good Evening";
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{message}</h1>
      <p>Current Time: {hour}:00</p>
    </div>
  );
}

export default Greeting;