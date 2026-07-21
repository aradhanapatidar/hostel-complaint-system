import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {

        e.preventDefault();

        if (
    email === "admin@gmail.com" &&
    password === "admin123"
) {

    localStorage.setItem("role", "admin");

    navigate("/admin");

} else {

    alert("Invalid Admin Credentials");

}

    };

    return (

        <div className="container">

            <form onSubmit={handleLogin}>

                <h2>Admin Login</h2>

                <input
                    type="email"
                    placeholder="Admin Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>

    );

}

export default AdminLogin;