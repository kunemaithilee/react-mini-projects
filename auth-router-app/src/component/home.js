import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Welcome to Home Page</h2>
      <p>This is a simple authentication app.</p>

      <Link to="/login">Go to Login</Link>
    </div>
  );
}

export default Home;