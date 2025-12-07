// Update Appointment by User (Modify)
router.put("/update/:id", fetchUser, async (req, res) => {
    try {
        const id = req.params.id;
        // Ensure user owns this appointment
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
