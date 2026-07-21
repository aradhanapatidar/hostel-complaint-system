import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function ComplaintDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [complaint, setComplaint] = useState(null);

    useEffect(() => {
        fetchComplaint();
    }, []);

    const fetchComplaint = async () => {

        try {

            const response = await fetch(`http://localhost:5000/complaint/${id}`);

            const data = await response.json();

            setComplaint(data);

        } catch (error) {

            console.log(error);
            alert("Failed to load complaint");

        }

    };

    if (!complaint) {
        return <h2>Loading...</h2>;
    }

    return (

        <div style={{ padding: "20px" }}>

            <h2>Complaint Details</h2>

            <p><strong>Title:</strong> {complaint.title}</p>

            <p><strong>Category:</strong> {complaint.category}</p>

            <p><strong>Description:</strong> {complaint.description}</p>

            <p><strong>Hostel:</strong> {complaint.hostel}</p>

            <p><strong>Room Number:</strong> {complaint.roomNumber}</p>

            <p><strong>Status:</strong> {complaint.status}</p>

            <br />

            <button onClick={() => navigate("/mycomplaints")}>
                Back
            </button>

        </div>

    );

}

export default ComplaintDetails;