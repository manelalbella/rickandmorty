import { Link, Outlet } from "react-router-dom";
import './navbar.css';

const Navbar = () => {
  return (
    <>
      <nav>
        <Link to="/">
          <h3>
            Rick & Morty
          </h3>
        </Link>
        <p>
          Manel Albella
        </p>
      </nav>

      <Outlet />
    </>
  )
}

export default Navbar;