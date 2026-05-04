import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Portfolio</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/add">Add Project</Link>
      </div>
    </nav>
  );
}

export default Navbar;