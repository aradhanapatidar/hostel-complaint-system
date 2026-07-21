import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useState } from "react";

function Login() {

    // State variables
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    // Handle form submit
   const handleSubmit = async (e) => {
    e.preventDefault();

    if (email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();
        
        if (data.success) {

    localStorage.setItem("token", data.token);
    localStorage.setItem("role", "student");
    localStorage.setItem("email", email);

    alert(data.message);

    navigate("/dashboard");

} else {

    alert(data.message);

}

    } catch (error) {
        console.log(error);
        alert("Failed to connect to server");
    }
};
    return (
        <div>
            <form onSubmit={handleSubmit}>

                <h2>Login</h2>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Email"
                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Password"
                />

                <button type="submit">
                    Login
                </button>
                <p>Are you an Admin?</p>

<button
    type="button"
    onClick={() => navigate("/adminlogin")}
>
    Admin Login
</button>
                 <p>
    Don't have an account? <Link to="/register">Register</Link>
</p>
<a href="#">Forgot Password?</a>

            </form>
        </div>
    );
}

export default Login;