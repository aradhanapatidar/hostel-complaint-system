import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
        resolved: 0
    });

    useEffect(() => {
        fetchStatistics();
    }, []);

    const fetchStatistics = async () => {

        const response = await fetch("http://localhost:5000/statistics");

        const data = await response.json();

        setStats(data);

    };
    const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    navigate("/");
};

    return (

        <div>

            <h1>Admin Dashboard</h1>

            <h3>Total Complaints : {stats.total}</h3>

            <h3>Pending : {stats.pending}</h3>

            <h3>In Progress : {stats.inProgress}</h3>

            <h3>Resolved : {stats.resolved}</h3>

            <br />

            <button onClick={() => navigate("/allcomplaints")}>
                View All Complaints
            </button>

            <br /><br />

            <button onClick={() => navigate("/users")}>
                View Registered Students
            </button>

            <br /><br />

            <button onClick={() => navigate("/")}>
                Logout
            </button>

        </div>

    );

}

export default AdminDashboard;