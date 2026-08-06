import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "60px" }}>
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <Link to="/">Go to Dashboard</Link>
    </div>
  );
}

export default NotFound;
