import "./Navbar.css";
import LoginModal from "../auth/LoginModal";

function Navbar() {
    return (
        <nav className="navbar">
            <h1 className="logo">Foodie</h1>

            <ul className="nav-links">
                <li>
                    <a href="#home">Home</a>
                </li>

                <li>
                    <a href="#menu">Menu</a>
                </li>

                <li>
                    <a href="#reviews">Reviews</a>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;