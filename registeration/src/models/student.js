const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  S_name: { type: String, required: true },
  S_aadhar: { type: String, required: true, unique: true },
  S_dob: { type: Date, required: true },
  S_add: { type: String, required: true },
  S_bg: { type: String },
  S_catg: { type: String },
  S_caste: { type: String },
  S_pob: { type: String },
  S_paadhar: { type: String },
  S_sadhar: { type: String },
});

module.exports = mongoose.model('Student', studentSchema);
