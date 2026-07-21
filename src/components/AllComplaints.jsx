import { useEffect, useState } from "react";

function AllComplaints() {

    const [complaints, setComplaints] = useState([]);
    const [search, setSearch] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");


    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {

        const response = await fetch("http://localhost:5000/allcomplaints");

        const data = await response.json();

        setComplaints(data);

    };


    const updateStatus = async (id, status) => {

    const response = await fetch(
        `http://localhost:5000/complaint/status/${id}`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                status
            })
        }
    );

    const data = await response.json();

    alert(data.message);

    fetchComplaints();

};
    return (

        <div>

            <h2>All Complaints</h2>

            <input
    type="text"
    placeholder="Search by Title"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>

<br /><br />

<select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
>
    <option value="All">All</option>
    <option value="Pending">Pending</option>
    <option value="In Progress">In Progress</option>
    <option value="Resolved">Resolved</option>
</select>

<br /><br />

            <table border="1" cellPadding="10">

                <thead>

                    <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Status</th>
                    </tr>

                </thead>

                <tbody>

                    {complaints
.filter((complaint) =>
    complaint.title.toLowerCase().includes(search.toLowerCase())
)
.filter((complaint) =>
    filterStatus === "All"
        ? true
        : complaint.status === filterStatus
)
.map((complaint) => (

                        <tr key={complaint._id}>

                            <td>{complaint.title}</td>
                            <td>{complaint.category}</td>
                            <td>

<select
    value={complaint.status}
    onChange={(e) =>
        updateStatus(
            complaint._id,
            e.target.value
        )
    }
>

    <option>Pending</option>

    <option>In Progress</option>

    <option>Resolved</option>

</select>

</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default AllComplaints;