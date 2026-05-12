import { useState } from "react";

function Login() {
    const [email, setEmail] = useState("");

    const handleLogin = () => {
        alert(`Logged in with ${email}`);
    };

    return (
        <div>
            <input
                type="email"
                placeholder="Enter email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleLogin}>
                Login
            </button>
        </div>
    );
}

export default Login;