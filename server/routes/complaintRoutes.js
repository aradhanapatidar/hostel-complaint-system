const express = require("express");
const router = express.Router();

const complaintController = require("../controllers/complaintController");

router.post("/complaint", complaintController.createComplaint);
router.get("/complaints", complaintController.getComplaints);
router.get("/complaint/:id", complaintController.getComplaintById);
router.put("/complaint/:id", complaintController.updateComplaint);
router.delete("/complaint/:id", complaintController.deleteComplaint);
router.get("/allcomplaints", complaintController.getAllComplaints);
router.put("/complaint/status/:id", complaintController.updateComplaintStatus);
router.get("/statistics", complaintController.getStatistics);

module.exports = router;