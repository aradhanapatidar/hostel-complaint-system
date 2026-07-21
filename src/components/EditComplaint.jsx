import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditComplaint() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [hostel, setHostel] = useState("");
    const [roomNumber, setRoomNumber] = useState("");

    useEffect(() => {
        fetchComplaint();
    }, []);

    const fetchComplaint = async () => {

        const response = await fetch(`http://localhost:5000/complaint/${id}`);
        const data = await response.json();

        setTitle(data.title);
        setCategory(data.category);
        setDescription(data.description);
        setHostel(data.hostel);
        setRoomNumber(data.roomNumber);

    };

    const handleUpdate = async (e) => {

        e.preventDefault();

        const response = await fetch(`http://localhost:5000/complaint/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                category,
                description,
                hostel,
                roomNumber
            })

        });

        const data = await response.json();

        alert(data.message);

        if (data.success) {
            navigate("/mycomplaints");
        }

    };

    return (

        <div className="container">

            <form onSubmit={handleUpdate}>

                <h2>Edit Complaint</h2>

                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <input
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <input
                    value={hostel}
                    onChange={(e) => setHostel(e.target.value)}
                />

                <input
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                />

                <button type="submit">
                    Update Complaint
                </button>

            </form>

        </div>

    );

}

export default EditComplaint;