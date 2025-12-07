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
