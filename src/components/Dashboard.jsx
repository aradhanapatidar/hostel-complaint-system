import "./Dashboard.css";
import { useNavigate } from "react-router-dom";


function Dashboard() {

    const navigate = useNavigate();

    const handleComplaint = () => {
        navigate("/complaint");
    };

    const handleMyComplaints = () => {

    navigate("/mycomplaints");

};
const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");
    navigate("/");
};

    return (
        <div>

            <h1>Welcome to Dashboard 🎉</h1>

            <button onClick={handleComplaint}>
                Raise Complaint
            </button>

            <br /><br />

            <button onClick={handleLogout}>
                Logout
            </button>
            <button onClick={handleMyComplaints}>
                 My Complaints
            </button>

        </div>
    );
}

export default Dashboard;