import { Link } from "react-router";

function Header() {
  return (
    <header className="header">
      <h1>EBD BNB</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/add">Add a listing</Link>
      </nav>
    </header>
  );
}

export default Header;