import { useState } from "react";

import "./LoginModal.css";

function LoginModal() {
    const [showModal, setShowModal] = useState(false);

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (email && password) {
            alert("Login Successful");
            setShowModal(false);
        } else {
            alert("Please fill all fields");
        }
    };

    return (
        <>
            <button
                className="login-btn"
                onClick={() => setShowModal(true)}
            >
                Login
            </button>

            {showModal && (
                <div className="modal-overlay">
                    <div className="login-modal">
                        <h2>Login</h2>

                        <input
                            type="email"
                            placeholder="Enter Email"
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="password"
                            placeholder="Enter Password"
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button onClick={handleLogin}>
                            Submit
                        </button>

                        <button
                            className="close-btn"
                            onClick={() => setShowModal(false)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}

export default LoginModal;