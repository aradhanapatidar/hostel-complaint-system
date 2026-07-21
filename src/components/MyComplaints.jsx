import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyComplaints() {

    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);

    useEffect(() => {

        fetchComplaints();

    }, []);

    const fetchComplaints = async () => {

        try {

            const response = await fetch("http://localhost:5000/complaints");

            const data = await response.json();

            setComplaints(data);

        } catch (error) {

            console.log(error);

            alert("Failed to load complaints");

        }

    };

    const deleteComplaint = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    const response = await fetch(
        `http://localhost:5000/complaint/${id}`,
        {
            method: "DELETE"
        }
    );

    const data = await response.json();

    alert(data.message);

    fetchComplaints();

};

    return (

        <div>

            <h2>My Complaints</h2>

           <table border="1" cellPadding="10">

    <thead>

        <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
        </tr>

    </thead>

    <tbody>

        {complaints.map((complaint) => (

            <tr key={complaint._id}>

                <td>{complaint.title}</td>
                <td>{complaint.category}</td>
                <td>{complaint.status}</td>

              <td>
    <button
        onClick={() => navigate(`/complaint/${complaint._id}`)}
    >
        View
    </button>

    {" "}

    <button
        onClick={() => navigate(`/editcomplaint/${complaint._id}`)}
    >
        Edit
    </button>

     {" "}

     <button
    onClick={() => deleteComplaint(complaint._id)}
>
    Delete
</button>
</td>

            </tr>

        ))}

    </tbody>

</table>

        </div>

    );

}

export default MyComplaints;