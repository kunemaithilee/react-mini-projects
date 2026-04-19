import React, { useState } from "react";

function LoginStatus() {

  // Step 1: create state
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Login Status</h2>

      {/* Short Circuiting */}
      {isLoggedIn && <p>You are logged in</p>}

      {/* Button */}
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        Toggle Login
      </button>
    </div>
  );
}

export default LoginStatus;