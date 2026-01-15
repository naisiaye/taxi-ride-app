import { Link } from "react-router-dom";

const Navbar = () => (
  <nav style={{ padding: 15, backgroundColor: "#eee" }}>
    <Link to="/">Home</Link> |<Link to="/about">About Us</Link> |
    <Link to="/services">Services</Link> |<Link to="/book">Book Ride</Link> |
    <Link to="/contact">Contact</Link>
  </nav>
);

export default Navbar;
