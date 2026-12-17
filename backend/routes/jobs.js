const express = require('express');
const router = express.Router();
const Job = require('../models/Job');

// 1. GET all jobs (with optional Search & Status Filter)
router.get('/', async (req, res) => {
  try {
    const { search, status } = req.query;
    const query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { position: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
      ];
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch job applications' });
  }
});

// 2. POST a new job application
router.post('/', async (req, res) => {
  try {
    const { company, position, status, location, salary, notes, appliedDate } = req.body;

    if (!company || !position) {
      return res.status(400).json({ error: 'Company and position are required.' });
    }

    const newJob = new Job({
      company,
      position,
      status,
      location,
      salary,
      notes,
      appliedDate,
    });

    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(400).json({ error: error.message || 'Failed to create job application' });
  }
});

// 3. PUT (Update) an existing job application
router.put('/:id', async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedJob) {
      return res.status(404).json({ error: 'Job application not found' });
    }

    res.json(updatedJob);
  } catch (error) {
    res.status(400).json({ error: error.message || 'Failed to update job application' });
  }
});

// 4. DELETE a job application
router.delete('/:id', async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({ error: 'Job application not found' });
    }

    res.json({ message: 'Job application deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete job application' });
  }
});

module.exports = router;