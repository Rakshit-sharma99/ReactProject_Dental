const mongoose = require('mongoose');
const AppointmentSchema = mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  service: { type: String },
  message: { type: String },
  status: { type: String, default: "pending" },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
});
//Create model of schema
const Appointment = mongoose.model('Appointment', AppointmentSchema);
module.exports = Appointment;