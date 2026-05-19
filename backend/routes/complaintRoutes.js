import express from 'express';
import {
  addComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
  deleteComplaint,
} from '../controllers/complaintController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addComplaint).get(protect, getComplaints);
router.route('/search').get(protect, getComplaints);
router
  .route('/:id')
  .get(protect, getComplaintById)
  .put(protect, admin, updateComplaintStatus)
  .delete(protect, deleteComplaint);

export default router;
