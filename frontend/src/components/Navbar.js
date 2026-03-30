import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar">
      <h2>🏡 Neighbourly Market</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/posts">Marketplace</Link>
        <Link to="/services">Services</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  )
}

export default Navbar