import { Link } from "react-router-dom";

function Navbar({ isLoggedIn }) {

  return (
    <div className="navbar">

      <h2 className="logo">⚡ TechStore</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
        {!isLoggedIn && <Link to="/login">Login</Link>}
      </div>

    </div>
  );
}

export default Navbar;