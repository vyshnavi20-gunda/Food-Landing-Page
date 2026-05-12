import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <h2>Foodie</h2>

            <p>
                Delicious food delivered to your doorstep.
            </p>

            <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#menu">Menu</a>
                <a href="#reviews">Reviews</a>
            </div>

            <p className="copyright">
                © 2026 Foodie. All Rights Reserved.
            </p>
        </footer>
    );
}

export default Footer;