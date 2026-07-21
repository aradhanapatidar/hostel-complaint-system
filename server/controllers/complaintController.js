
//complaint form

const Complaint = require("../model/Complaint");
const User = require("../model/user");
const createComplaint = async (req, res) => {
    // paste your POST /complaint logic here
    try {

        const { title, category, description, hostel, roomNumber } = req.body;

        const complaint = new Complaint({
            title,
            category,
            description,
            hostel,
            roomNumber
        });

        await complaint.save();
        console.log("Complaint Saved Successfully");

        res.json({
            success: true,
            message: "Complaint Submitted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Server Error"
        });

    }
};

// ======================
// Get All Complaints
// ======================


const getComplaints = async (req, res) => {
    // paste your GET /complaints logic here

     try {

        const complaints = await Complaint.find();

        res.json(complaints);

    } catch (error) {

        console.log(error);

        res.json([]);
    }
};


const getComplaintById = async (req, res) => {
    // paste your GET /complaint/:id logic here

    try {

        const complaint = await Complaint.findById(req.params.id);

        res.json(complaint);

    } catch (error) {

        console.log(error);

        res.json(null);

    }
};

const getAllComplaints = async (req, res) => {
    // paste your GET /allcomplaints logic here
    try {

        const complaints = await Complaint.find();

        res.json(complaints);

    } catch (error) {

        console.log(error);

        res.json([]);

    }
};

const updateComplaint = async (req, res) => {
    // paste your PUT /complaint/:id logic here

    try {

        const updatedComplaint = await Complaint.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new: true }

        );

        res.json({

            success: true,

            message: "Complaint Updated Successfully",

            complaint: updatedComplaint

        });

    } catch (error) {

        console.log(error);

        res.json({

            success: false,

            message: "Server Error"

        });

    }
};

const deleteComplaint = async (req, res) => {
    // paste your DELETE /complaint/:id logic here
    try {

        await Complaint.findByIdAndDelete(req.params.id);

        res.json({
            success: true,
            message: "Complaint Deleted Successfully"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Server Error"
        });

    }
};

const updateComplaintStatus = async (req, res) => {
    // paste your PUT /complaint/status/:id logic here
    try {

        const { status } = req.body;

        await Complaint.findByIdAndUpdate(
            req.params.id,
            { status }
        );

        res.json({
            success: true,
            message: "Status Updated Successfully"
        });

    } catch (error) {

        console.log(error);

        res.json({
            success: false,
            message: "Server Error"
        });

    }
};

const getStatistics = async (req, res) => {
    // paste your GET /statistics logic here
    try {

        const total = await Complaint.countDocuments();

        const pending = await Complaint.countDocuments({
            status: "Pending"
        });

        const inProgress = await Complaint.countDocuments({
            status: "In Progress"
        });

        const resolved = await Complaint.countDocuments({
            status: "Resolved"
        });

        res.json({
            total,
            pending,
            inProgress,
            resolved
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};


module.exports = {
    createComplaint,
    getComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint,
    getAllComplaints,
    updateComplaintStatus,
    getStatistics
};