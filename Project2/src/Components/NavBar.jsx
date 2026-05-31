import { Link } from "react-router-dom";
import logo from "../assets/Logo.png";
import "./NavBar.css";
const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Logo" />
        <h2>CarZone</h2>
      </div>

      <div className="links">
        <Link to={"/"} >
          Home
        </Link>
        <Link to={"/Mercedes"}>
         Mercedes
        </Link>
        <Link to={"/BMW"}>
          BMW
        </Link>
        <Link to={"/Audi"}>
         Audi
        </Link>
       <Link to={"/ContactUs"}>
        ContactUs
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;