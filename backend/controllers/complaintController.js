import Complaint from '../models/Complaint.js';

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private
export const addComplaint = async (req, res) => {
  const { title, description, category, location, priority, department, aiSummary, aiResponse } = req.body;

  try {
    const complaint = new Complaint({
      user: req.user._id,
      name: req.user.name,
      email: req.user.email,
      title,
      description,
      category,
      location,
      priority: priority || 'Medium',
      department: department || 'General',
      aiSummary: aiSummary || '',
      aiResponse: aiResponse || '',
    });

    const createdComplaint = await complaint.save();
    res.status(201).json(createdComplaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all complaints (or search by location/category)
// @route   GET /api/complaints
// @access  Private
export const getComplaints = async (req, res) => {
  try {
    const { location, category, status } = req.query;
    let query = {};

    // Filter by location if provided
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    
    if (category) {
      query.category = category;
    }

    if (status) {
      query.status = status;
    }

    // Normal users see only their own complaints unless admin
    if (req.user.role !== 'admin') {
      query.user = req.user._id;
    }

    const complaints = await Complaint.find(query).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
export const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
      // Check if user is admin or the owner
      if (req.user.role === 'admin' || complaint.user.toString() === req.user._id.toString()) {
        res.json(complaint);
      } else {
        res.status(401).json({ message: 'Not authorized to view this complaint' });
      }
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private/Admin
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
      complaint.status = status || complaint.status;
      const updatedComplaint = await complaint.save();
      res.json(updatedComplaint);
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete complaint
// @route   DELETE /api/complaints/:id
// @access  Private
export const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
      if (req.user.role === 'admin' || complaint.user.toString() === req.user._id.toString()) {
        await complaint.deleteOne();
        res.json({ message: 'Complaint removed' });
      } else {
        res.status(401).json({ message: 'Not authorized to delete this complaint' });
      }
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
