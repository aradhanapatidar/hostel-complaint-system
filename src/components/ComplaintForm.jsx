import "./ComplaintForm.css";
import { useState } from "react";

function ComplaintForm() {

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [hostel, setHostel] = useState("");
    const [roomNumber, setRoomNumber] = useState("");

    const handleSubmit = async (e) => {

    e.preventDefault();

    if (
        title === "" ||
        category === "" ||
        description === "" ||
        hostel === "" ||
        roomNumber === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    try {

        const response = await fetch("http://localhost:5000/complaint", {

            method: "POST",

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

            setTitle("");
            setCategory("");
            setDescription("");
            setHostel("");
            setRoomNumber("");

        }

    } catch (error) {

        console.log(error);

        alert("Failed to connect to server");

    }

};
    return (

        <div className="container">

            <form onSubmit={handleSubmit}>

                <h2>Raise Complaint</h2>

                <input
                    type="text"
                    placeholder="Complaint Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">Select Category</option>
                    <option>Electrical</option>
                    <option>Plumbing</option>
                    <option>Cleaning</option>
                    <option>Internet</option>
                    <option>Furniture</option>
                    <option>Security</option>
                    <option>Other</option>
                </select>

                <textarea
                    placeholder="Describe your complaint"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                ></textarea>

                <input
                    type="text"
                    placeholder="Hostel Name"
                    value={hostel}
                    onChange={(e) => setHostel(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Room Number"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                />

                <button type="submit">
                    Submit Complaint
                </button>

            </form>

        </div>

    );

}

export default ComplaintForm;