const express = require('express');
const router = express.Router();
const Appointment = require('../Model/AppointmentModel');//importing Schema/model
const sendMail = require('../utils/sendMail');

const { body, validationResult } = require('express-validator');//Adding Validations
const fetchUser = require('../middleware/fetchUser');

//Booking Appointment By Patients
router.post('/appointment', fetchUser, [body("name").notEmpty().withMessage("Name is required"),
body("phone").isLength({ min: 10, max: 10 }).withMessage("Enter valid phone number"),
body("email").isEmail().withMessage("Enter a valid email"),
body("date").notEmpty().withMessage("Date is required"),
body("time").notEmpty().withMessage("Time is required"),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const user = new Appointment({
      user: req.user.userId,
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email,
      date: req.body.date,
      time: req.body.time,
      service: req.body.service,
      message: req.body.message
    })
    await user.save();
    res.status(201).json({ message: "Done" })
  }
  catch (err) {
    console.error(err);
    res.status(500).json({ message: "errors" });
  }
})

// View My Appointments
router.get("/my-appointments", fetchUser, async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user.userId }).sort({ date: 1 });
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// Update Appointment by User (Modify)
router.put("/update/:id", fetchUser, async (req, res) => {
  try {
    const id = req.params.id;
    const appointment = await Appointment.findOne({ _id: id, user: req.user.userId });

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found or unauthorized" });
    }

    if (appointment.status !== 'pending') {
      return res.status(400).json({ message: "Cannot modify processed appointments" });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(id, {
      service: req.body.service || appointment.service,
      date: req.body.date || appointment.date,
      time: req.body.time || appointment.time,
      message: req.body.message || appointment.message
    }, { new: true });

    res.json(updatedAppointment);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating appointment" });
  }
});

//Viewing Appointments by Admin
router.get("/view", async (req, res) => {
  try {
    const appointment = await Appointment.find();
    res.json(appointment);
  }
  catch (err) {
    console.log(err);

  }
})


//Updating  Appointment by Admin
router.put("/accept/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const appointment = await Appointment.findByIdAndUpdate(id, { status: "accepted" }, { new: true });
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    await sendMail(
      appointment.email,
      "Appointment Accepted",
      `Hello ${appointment.name}, your appointment on ${appointment.date} at ${appointment.time} has been accepted!`
    );
    res.json(appointment);
  }
  catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error accepting appointment" });
  }
})

//Decline
router.put("/decline/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const appointment = await Appointment.findByIdAndUpdate(id, { status: "declined" }, { new: true });

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    await sendMail(
      appointment.email,
      "Appointment Declined",
      `Hello ${appointment.name}, we are sorry to inform you that your appointment on ${appointment.date} at ${appointment.time} was declined.`
    );

    res.json({ message: "Appointment declined and email sent!", appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error declining appointment" });
  }
});
module.exports = router;
