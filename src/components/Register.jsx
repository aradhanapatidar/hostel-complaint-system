import { Link } from "react-router-dom";
import "./Register.css";
import { useState } from "react";

function Register() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

   const handleSubmit = async (e) => {
    e.preventDefault();

    alert("Button Clicked");

    console.log("Button Clicked");

    try {
        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        alert("Request Sent");

        const data = await response.json();

        alert(data.message);

    } catch (error) {
    console.log(error);
    alert(error.message);
}
};

    return (

        <div className="container">

            <form onSubmit={handleSubmit}>

                <h2>Register</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">
                    Register
                </button>

                <p>
    Already have an account? <Link to="/">Login</Link>
</p>

            </form>

        </div>

    );
}

export default Register;