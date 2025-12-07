const jwt = require('jsonwebtoken');
const JWT_SECRET = "supersecretkey_change_this_later";

const fetchUser = (req, res, next) => {
    // Get token from header
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ error: "Please authenticate using a valid token" });
    }
    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.user = data;
        next();
    } catch (error) {
        res.status(401).send({ error: "Please authenticate using a valid token" });
    }
}

module.exports = fetchUser;
