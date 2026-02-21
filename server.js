require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Company = require('../models/Company');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

/* DB CONNECT */
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log(err));

/* CREATE */
app.post('/companies', async (req, res) => {
  try {
    const company = new Company(req.body);
    await company.save();
    res.json({ message: "Company Added Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* READ ALL */
app.get('/companies', async (req, res) => {
  try {
    const companies = await Company.find().sort({ createdAt: -1 });
    res.json(companies);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* READ SINGLE */
app.get('/companies/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    res.json(company);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* UPDATE */
app.put('/companies/:id', async (req, res) => {
  try {
    await Company.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Company Updated Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* DELETE */
app.delete('/companies/:id', async (req, res) => {
  try {
    await Company.findByIdAndDelete(req.params.id);
    res.json({ message: "Company Deleted Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});